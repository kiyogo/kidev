import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { z } from "zod";

const connectSchema = z.object({
  name: z.string().trim().min(2, "Vui lòng nhập họ tên hợp lệ.").max(120),
  organization: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Địa chỉ email không hợp lệ.").max(160),
  track: z.string().trim().min(2).max(160),
  message: z
    .string()
    .trim()
    .min(12, "Vui lòng mô tả nội dung chi tiết hơn (tối thiểu 12 ký tự).")
    .max(3000),
  website: z.string().optional().default(""),
});

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const history = (rateBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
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
      request.headers.get("x-real-ip") ||
      forwarded?.split(",")[0]?.trim() ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          status: "error",
          message: "Bạn gửi yêu cầu quá nhanh. Vui lòng thử lại sau 1 phút.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = connectSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message ?? "Dữ liệu không hợp lệ.";
      return NextResponse.json(
        { status: "error", message: firstIssue },
        { status: 400 }
      );
    }

    // Silent accept for honeypot bots
    if (parsed.data.website.trim() !== "") {
      return NextResponse.json({
        status: "ok",
        message: "Đã tiếp nhận thông điệp. Đội ngũ kỹ thuật KIYODEV sẽ phản hồi sớm.",
      });
    }

    const dataDir = path.join(process.cwd(), "runtime-data");
    const filePath = path.join(dataDir, "connect-submissions.json");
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
      id: `kd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      name: parsed.data.name,
      organization: parsed.data.organization,
      email: parsed.data.email,
      track: parsed.data.track,
      message: parsed.data.message,
      ip,
      createdAt: new Date().toISOString(),
    };

    existing.unshift(record);
    await fs.writeFile(
      filePath,
      JSON.stringify(existing.slice(0, 1000), null, 2),
      "utf8"
    );

    return NextResponse.json(
      {
        status: "ok",
        id: record.id,
        message: "Đã tiếp nhận thông điệp. Đội ngũ kỹ thuật KIYODEV sẽ phản hồi sớm.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        message: "Không thể xử lý yêu cầu lúc này. Vui lòng thử lại sau.",
      },
      { status: 500 }
    );
  }
}
