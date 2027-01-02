import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";
import { findCatalogProduct } from "@/data/catalog";

const orderSchema = z.object({
  customerName: z.string().trim().min(2, "Vui lòng nhập họ tên người đặt hàng.").max(120),
  organization: z.string().trim().max(160).optional().default(""),
  taxCode: z.string().trim().max(32).optional().default(""),
  phone: z.string().trim().min(8, "Vui lòng nhập số điện thoại hợp lệ.").max(24),
  email: z.string().trim().email("Địa chỉ email không hợp lệ.").max(160),
  address: z.string().trim().min(5, "Vui lòng nhập địa chỉ liên hệ hoặc địa chỉ xuất hóa đơn.").max(240),
  paymentMethod: z.enum(["vietqr", "contract_milestone"]),
  note: z.string().trim().max(2000).optional().default(""),
  items: z
    .array(
      z.object({
        sku: z.string().trim().min(2).max(40),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1, "Giỏ hàng cần có ít nhất 01 sản phẩm/dịch vụ."),
});

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 8;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const history = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (history.length >= RATE_MAX) {
    rateBuckets.set(ip, history);
    return true;
  }
  history.push(now);
  rateBuckets.set(ip, history);
  return false;
}

export async function POST(request: Request) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip =
      request.headers.get("x-real-ip") || forwarded?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { status: "error", message: "Bạn gửi yêu cầu quá nhanh. Vui lòng thử lại sau 1 phút." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          status: "error",
          message: parsed.error.issues[0]?.message ?? "Dữ liệu đơn hàng không hợp lệ.",
        },
        { status: 400 }
      );
    }

    const resolvedItems = parsed.data.items.map((it) => {
      const prod = findCatalogProduct(it.sku);
      if (!prod) return null;
      return {
        sku: prod.sku,
        name: prod.name,
        unitPriceVnd: prod.priceVnd,
        quantity: it.quantity,
        lineTotalVnd: prod.priceVnd * it.quantity,
      };
    });

    if (resolvedItems.some((x) => x === null)) {
      return NextResponse.json(
        { status: "error", message: "Có mã sản phẩm không tồn tại trong danh mục KIYODEV." },
        { status: 400 }
      );
    }

    const validItems = resolvedItems.filter((x): x is NonNullable<typeof x> => Boolean(x));
    const totalVnd = validItems.reduce((sum, item) => sum + item.lineTotalVnd, 0);
    const orderCode = `KD-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const dataDir = path.join(process.cwd(), "runtime-data");
    const filePath = path.join(dataDir, "orders.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const decoded = JSON.parse(raw);
      if (Array.isArray(decoded)) existing = decoded;
    } catch {
      existing = [];
    }

    const record = {
      orderCode,
      customerName: parsed.data.customerName,
      organization: parsed.data.organization,
      taxCode: parsed.data.taxCode,
      phone: parsed.data.phone,
      email: parsed.data.email,
      address: parsed.data.address,
      paymentMethod: parsed.data.paymentMethod,
      note: parsed.data.note,
      items: validItems,
      totalVnd,
      status: "RECEIVED",
      ip,
      createdAt: new Date().toISOString(),
    };

    existing.unshift(record);
    await fs.writeFile(filePath, JSON.stringify(existing.slice(0, 1000), null, 2), "utf8");

    return NextResponse.json(
      {
        status: "ok",
        orderCode,
        totalVnd,
        items: validItems,
        message: "Đã tiếp nhận đơn đặt hàng thành công. CÔNG TY CỔ PHẦN KIYOVN sẽ liên hệ xác nhận trong tối đa 01 giờ làm việc.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { status: "error", message: "Không thể xử lý đơn đặt hàng lúc này. Vui lòng thử lại." },
      { status: 500 }
    );
  }
}
