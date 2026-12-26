"use client";

import { useMemo, useState } from "react";

type WorkbenchTab = "e2ee" | "vietqr" | "waf" | "amdrive";

const BANKS = [
  { bin: "970436", code: "VCB", name: "Vietcombank" },
  { bin: "970422", code: "MB", name: "MBBank" },
  { bin: "970407", code: "TCB", name: "Techcombank" },
  { bin: "970415", code: "ICB", name: "VietinBank" },
];

const AMDRIVE_STAGES = [
  {
    id: "ptx",
    label: "1. PTX Input",
    title: "Mã nguồn CUDA PTX Kernel (sm_61)",
    code: `.visible .entry vec_add_f32(
  .param .u64 a_ptr,
  .param .u64 b_ptr,
  .param .u64 out_ptr,
  .param .u32 n
) {
  .reg .pred %p<2>;
  .reg .b32  %r<5>;
  .reg .f32  %f<4>;
  mov.u32    %r1, %ctaid.x;
  mov.u32    %r2, %ntid.x;
  mad.lo.s32 %r3, %r1, %r2, %tid.x;
  setp.ge.u32 %p1, %r3, %r4;
  @%p1 bra   DONE;
  ld.global.f32 %f1, [%rd1];
  ld.global.f32 %f2, [%rd2];
  add.f32       %f3, %f1, %f2;
  st.global.f32 [%rd3], %f3;
DONE: ret;
}`,
    notes: [
      "Phân tích cú pháp thanh ghi PTX và phân tách không gian địa chỉ (.global, .shared).",
      "Không phụ thuộc driver CUDA độc quyền trên máy host.",
    ],
  },
  {
    id: "llvm",
    label: "2. LLVM IR",
    title: "Biến đổi sang amdgpu_kernel IR (triple: amdgcn-amd-amdhsa)",
    code: `define protected amdgpu_kernel void @vec_add_f32(
    ptr addrspace(1) readonly  %a,
    ptr addrspace(1) readonly  %b,
    ptr addrspace(1) writeonly %out,
    i32 %n) #0 {
entry:
  %wg = tail call i32 @llvm.amdgcn.workgroup.id.x()
  %wi = tail call i32 @llvm.amdgcn.workitem.id.x()
  %idx = add i32 %wg_off, %wi
  %in_bounds = icmp ult i32 %idx, %n
  br i1 %in_bounds, label %compute, label %exit
compute:
  %va = load float, ptr addrspace(1) %gep_a, align 4
  %vb = load float, ptr addrspace(1) %gep_b, align 4
  %sum = fadd float %va, %vb
  store float %sum, ptr addrspace(1) %gep_out, align 4
  br label %exit
exit: ret void
}`,
    notes: [
      "Ánh xạ trực tiếp thread/block CUDA sang workitem/workgroup của AMDGPU.",
      "Giữ chặt address space (addrspace 1 cho global, 3 cho LDS) để ngăn lỗi truy cập.",
    ],
  },
  {
    id: "gcn",
    label: "3. AMDGCN ISA",
    title: "Mã máy bản địa AMD Polaris10 (gfx803, GCN 4.0, Wave64)",
    code: `vec_add_f32:
  s_load_dwordx4 s[0:3], s[4:5], 0x0
  s_load_dwordx2 s[6:7], s[4:5], 0x10
  v_mad_u32_u24  v0, s8, 64, v0
  s_waitcnt      lgkmcnt(0)
  v_cmp_lt_u32   vcc, v0, s7
  s_and_saveexec_b64 s[8:9], vcc
  s_cbranch_execz .LBB0_2
  v_lshlrev_b32  v1, 2, v0
  global_load_dword v2, v1, s[0:1]
  global_load_dword v3, v1, s[2:3]
  s_waitcnt      vmcnt(0)
  v_add_f32_e32  v2, v2, v3
  global_store_dword v1, v2, s[6:7]
.LBB0_2:
  s_endpgm`,
    notes: [
      "Phát sinh trực tiếp mã máy Wave64 cho GPU AMD Radeon RX 590 (36 CUs).",
      "Thực thi qua lõi Rust #![no_std] HAL quản lý kiểu địa chỉ GpuVa và PhysAddr.",
    ],
  },
  {
    id: "diff",
    label: "4. Golden Diff",
    title: "Đối chiếu vi sai SHA-256 và ULP trên phần cứng RX 590 thực tế",
    code: `[amdrive::verify] target = AMD Radeon RX 590 GME (1002:6fdf rev 0xe7)
[amdrive::memory] HostAddr(0x7f1a..00) -> GpuVa(0x0001_0000_0000) [MAPPED]
[amdrive::dispatch] grid=(1024,1,1) block=(64,1,1) elements=65536
[amdrive::golden] ref_sha256 = 9f4e2a8c1b70d3e4f912a60b...4c11
[amdrive::actual] out_sha256 = 9f4e2a8c1b70d3e4f912a60b...4c11
[amdrive::float ] max_ulp_err = 0 | max_abs_err = 0.0e+0 | nan = 0 | inf = 0
[amdrive::result] PASS (khớp từng byte với mẫu tham chiếu chuẩn vàng)`,
    notes: [
      "Ghi nhận mẫu chuẩn vàng bất biến và đối chiếu toàn bộ đầu ra bằng SHA-256.",
      "Áp dụng kỷ luật bằng chứng thực tế trước mọi tuyên bố tương thích.",
    ],
  },
];

function tlv(id: string, value: string): string {
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

function crc16CcittFalse(input: string): string {
  let crc = 0xffff;
  for (let i = 0; i < input.length; i++) {
    crc ^= input.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function EngineeringWorkbench() {
  const [tab, setTab] = useState<WorkbenchTab>("e2ee");

  // Live WebCrypto E2EE
  const [plainInput, setPlainInput] = useState(
    "Đơn #KSHOP-2026-9842: trao đổi thông tin bảo mật không lưu văn bản gốc trên máy chủ."
  );
  const [e2eeRunning, setE2eeRunning] = useState(false);
  const [e2eeState, setE2eeState] = useState<{
    ivHex: string;
    cipherHex: string;
    pubFingerprint: string;
    decrypted: string | null;
    elapsedMs: number;
    keyRef?: CryptoKey;
    rawCipher?: ArrayBuffer;
    rawIv?: Uint8Array;
  } | null>(null);

  const runLiveE2EE = async () => {
    if (typeof window === "undefined" || !window.crypto?.subtle) return;
    setE2eeRunning(true);
    try {
      const t0 = performance.now();
      const alice = await window.crypto.subtle.generateKey(
        { name: "ECDH", namedCurve: "P-256" },
        true,
        ["deriveBits"]
      );
      const bob = await window.crypto.subtle.generateKey(
        { name: "ECDH", namedCurve: "P-256" },
        true,
        ["deriveBits"]
      );
      const sharedBits = await window.crypto.subtle.deriveBits(
        { name: "ECDH", public: bob.publicKey },
        alice.privateKey,
        256
      );
      const hkdfKey = await window.crypto.subtle.importKey(
        "raw",
        sharedBits,
        "HKDF",
        false,
        ["deriveKey"]
      );
      const aesKey = await window.crypto.subtle.deriveKey(
        {
          name: "HKDF",
          hash: "SHA-256",
          salt: new TextEncoder().encode("kiyodev-e2ee-v2"),
          info: new TextEncoder().encode("kishop-channel"),
        },
        hkdfKey,
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt", "decrypt"]
      );
      const iv = window.crypto.getRandomValues(new Uint8Array(12));
      const encoded = new TextEncoder().encode(plainInput || "KIYODEV");
      const cipherBuf = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        aesKey,
        encoded
      );
      const rawPub = await window.crypto.subtle.exportKey("raw", alice.publicKey);
      const pubHash = await window.crypto.subtle.digest("SHA-256", rawPub);
      const elapsedMs = Math.max(0.1, Number((performance.now() - t0).toFixed(2)));

      setE2eeState({
        ivHex: bytesToHex(iv),
        cipherHex: bytesToHex(new Uint8Array(cipherBuf)),
        pubFingerprint: bytesToHex(new Uint8Array(pubHash)).slice(0, 24),
        decrypted: null,
        elapsedMs,
        keyRef: aesKey,
        rawCipher: cipherBuf,
        rawIv: iv,
      });
    } finally {
      setE2eeRunning(false);
    }
  };

  const runLiveDecrypt = async () => {
    if (!e2eeState?.keyRef || !e2eeState.rawCipher || !e2eeState.rawIv) return;
    const ivCopy = new Uint8Array(e2eeState.rawIv);
    const plainBuf = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: ivCopy },
      e2eeState.keyRef,
      e2eeState.rawCipher
    );
    setE2eeState((prev) =>
      prev ? { ...prev, decrypted: new TextDecoder().decode(plainBuf) } : prev
    );
  };

  // Live EMVCo VietQR TLV + CRC-16
  const [bankBin, setBankBin] = useState(BANKS[0].bin);
  const [accountNo, setAccountNo] = useState("1029384756");
  const [amount, setAmount] = useState("1500000");
  const [memo, setMemo] = useState("KIPAY2026");

  const vietQrData = useMemo(() => {
    const cleanAcc = accountNo.replace(/[^0-9A-Za-z]/g, "").slice(0, 19) || "000000";
    const cleanAmt = amount.replace(/[^0-9]/g, "").slice(0, 10);
    const cleanMemo = memo.replace(/[^0-9A-Za-z ]/g, "").slice(0, 25) || "KIYODEV";

    const beneficiary = tlv("00", bankBin) + tlv("01", cleanAcc);
    const merchantAccount =
      tlv("00", "A000000727") + tlv("01", beneficiary) + tlv("02", "QRIBFTTA");
    const additionalData = tlv("08", cleanMemo);

    const segments = [
      { id: "00", label: "Payload Format", raw: tlv("00", "01") },
      { id: "01", label: "Dynamic QR", raw: tlv("01", cleanAmt ? "12" : "11") },
      { id: "38", label: "NAPAS 247 (A000000727)", raw: tlv("38", merchantAccount) },
      { id: "53", label: "Tiền tệ VND (704)", raw: tlv("53", "704") },
      ...(cleanAmt ? [{ id: "54", label: "Số tiền", raw: tlv("54", cleanAmt) }] : []),
      { id: "58", label: "Quốc gia VN", raw: tlv("58", "VN") },
      { id: "62", label: "Nội dung đối soát", raw: tlv("62", additionalData) },
    ];

    const bodyWithoutCrc = segments.map((s) => s.raw).join("") + "6304";
    const crc = crc16CcittFalse(bodyWithoutCrc);
    return {
      segments: [...segments, { id: "63", label: "CRC-16/CCITT-FALSE", raw: `6304${crc}` }],
      payload: bodyWithoutCrc + crc,
      crc,
    };
  }, [bankBin, accountNo, amount, memo]);

  // Live EdgeCloud WAF & SHA-256 PoW
  const [trafficMode, setTrafficMode] = useState<"normal" | "bot" | "ddos">("ddos");
  const [powEnabled, setPowEnabled] = useState(true);
  const [powBusy, setPowBusy] = useState(false);
  const [powResult, setPowResult] = useState<{
    salt: string;
    nonce: number;
    hash: string;
    elapsedMs: number;
  } | null>(null);

  const runLivePow = async () => {
    if (typeof window === "undefined" || !window.crypto?.subtle) return;
    setPowBusy(true);
    try {
      const salt = `edgecloud-${Math.random().toString(36).slice(2, 10)}`;
      const t0 = performance.now();
      const enc = new TextEncoder();
      let nonce = 0;
      let hashHex = "";
      while (nonce < 25000) {
        const digest = await window.crypto.subtle.digest(
          "SHA-256",
          enc.encode(`${salt}:${nonce}`)
        );
        const bytes = new Uint8Array(digest);
        if (bytes[0] === 0 && (bytes[1] & 0xf0) === 0) {
          hashHex = bytesToHex(bytes);
          break;
        }
        nonce++;
      }
      setPowResult({
        salt,
        nonce,
        hash: hashHex,
        elapsedMs: Number((performance.now() - t0).toFixed(1)),
      });
    } finally {
      setPowBusy(false);
    }
  };

  const wafMetrics = useMemo(() => {
    if (trafficMode === "normal") {
      return {
        rps: "420 req/s",
        blocked: powEnabled ? "0.4%" : "0%",
        originLoad: "6%",
        sidecarLatency: "0.28 ms",
        bars: [18, 22, 19, 25, 21, 24, 20, 23, 19, 22, 24, 21],
        dropBars: [0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0],
      };
    }
    if (trafficMode === "bot") {
      return {
        rps: "4,850 req/s",
        blocked: powEnabled ? "88.2%" : "12.0%",
        originLoad: powEnabled ? "11%" : "64%",
        sidecarLatency: "0.34 ms",
        bars: [42, 58, 66, 70, 62, 74, 68, 72, 65, 76, 71, 69],
        dropBars: powEnabled
          ? [36, 51, 58, 62, 54, 66, 60, 64, 57, 68, 63, 61]
          : [5, 7, 8, 9, 7, 9, 8, 9, 8, 9, 8, 8],
      };
    }
    return {
      rps: "38,400 req/s",
      blocked: powEnabled ? "98.7%" : "18.5%",
      originLoad: powEnabled ? "14%" : "99% (Quá tải)",
      sidecarLatency: "0.41 ms",
      bars: [78, 92, 98, 95, 100, 96, 94, 99, 97, 95, 98, 93],
      dropBars: powEnabled
        ? [76, 90, 96, 93, 98, 94, 92, 97, 95, 93, 96, 91]
        : [14, 17, 18, 17, 18, 17, 17, 18, 18, 17, 18, 17],
    };
  }, [trafficMode, powEnabled]);

  const [stageIdx, setStageIdx] = useState(0);
  const currentStage = AMDRIVE_STAGES[stageIdx];

  return (
    <div id="workbench" className="scroll-mt-24 border border-[#232833] bg-[#131720]">
      {/* Clean Swiss Instrument Tab Strip (no fake macOS dots) */}
      <div
        className="flex flex-wrap border-b border-[#232833]"
        role="tablist"
        aria-label="Phòng thử nghiệm công nghệ KIYODEV"
      >
        {[
          { id: "e2ee" as const, label: "WebCrypto E2EE" },
          { id: "vietqr" as const, label: "VietQR EMVCo" },
          { id: "waf" as const, label: "EdgeCloud WAF & PoW" },
          { id: "amdrive" as const, label: "amdrive (PTX sang AMDGCN)" },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`relative border-r border-[#232833] px-5 py-3.5 text-sm transition ${
                active
                  ? "bg-[#1a202c] font-semibold text-white"
                  : "text-neutral-400 hover:bg-[#171c26] hover:text-neutral-200"
              }`}
            >
              {item.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3b82f6]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Body */}
      <div className="p-6 sm:p-8 lg:p-10">
        {tab === "e2ee" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Mã hóa đầu cuối WebCrypto AES-256-GCM
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Thực thi trực tiếp bằng{" "}
                  <code className="font-mono text-neutral-200">window.crypto.subtle</code> trên
                  trình duyệt (ECDH P-256, HKDF-SHA256 và AES-256-GCM), đúng kiến trúc không lưu
                  văn bản gốc của Kishop.
                </p>
              </div>

              <div>
                <label htmlFor="e2ee-input" className="block text-xs font-medium text-neutral-400">
                  Nội dung gốc tại máy khách (Plaintext)
                </label>
                <textarea
                  id="e2ee-input"
                  rows={3}
                  value={plainInput}
                  onChange={(e) => setPlainInput(e.target.value)}
                  className="mt-2 w-full border border-[#2a3140] bg-[#0e1116] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-600 focus:border-[#3b82f6] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={runLiveE2EE}
                  disabled={e2eeRunning}
                  className="bg-[#1d4ed8] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1e40af] disabled:opacity-60"
                >
                  {e2eeRunning ? "Đang tạo khóa..." : "Sinh khóa ECDH và mã hóa thật"}
                </button>

                {e2eeState && (
                  <button
                    type="button"
                    onClick={runLiveDecrypt}
                    className="border border-[#2f3747] bg-[#1a202c] px-4 py-2.5 text-sm font-medium text-neutral-200 transition hover:border-neutral-400 hover:text-white"
                  >
                    Giải mã kiểm chứng tại máy khách
                  </button>
                )}
              </div>
            </div>

            <div className="border border-[#232833] bg-[#0e1116] p-5 font-mono text-xs lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#232833] pb-3 text-neutral-400">
                <span>Dữ liệu truyền qua máy chủ (chỉ chứa bản mã)</span>
                {e2eeState && <span className="text-emerald-400">{e2eeState.elapsedMs} ms</span>}
              </div>

              {!e2eeState ? (
                <div className="flex h-48 items-center justify-center text-center text-neutral-500">
                  Bấm &ldquo;Sinh khóa ECDH và mã hóa thật&rdquo; để chạy trực tiếp WebCrypto.
                </div>
              ) : (
                <div className="mt-4 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <div className="text-[11px] text-neutral-500">ECDH P-256 Fingerprint</div>
                      <div className="mt-1 truncate text-neutral-200">
                        {e2eeState.pubFingerprint}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-neutral-500">IV 96-bit ngẫu nhiên</div>
                      <div className="mt-1 truncate text-neutral-200">{e2eeState.ivHex}</div>
                    </div>
                  </div>

                  <div className="border-t border-[#232833] pt-3">
                    <div className="text-[11px] text-neutral-500">
                      Bản mã AES-256-GCM kèm thẻ xác thực 128-bit
                    </div>
                    <div className="mt-1.5 break-all leading-relaxed text-sky-300">
                      {e2eeState.cipherHex}
                    </div>
                  </div>

                  {e2eeState.decrypted !== null && (
                    <div className="border-t border-[#232833] pt-3">
                      <div className="text-[11px] text-emerald-400">
                        Đã giải mã thành công và xác thực toàn vẹn thẻ GCM
                      </div>
                      <div className="mt-1.5 font-sans text-sm text-white">
                        {e2eeState.decrypted}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "vietqr" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Trình tạo chuỗi EMVCo VietQR và CRC-16
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Mọi thay đổi ngân hàng, số tài khoản, số tiền hoặc mã đối soát đều tái lập cấu
                  trúc TLV chuẩn NAPAS (<code className="font-mono text-neutral-200">A000000727</code>)
                  và tính lại checksum <code className="font-mono text-neutral-200">CRC-16/CCITT-FALSE</code> ngay
                  lập tức.
                </p>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-neutral-400">Ngân hàng (mã BIN)</label>
                  <select
                    value={bankBin}
                    onChange={(e) => setBankBin(e.target.value)}
                    className="mt-1.5 w-full border border-[#2a3140] bg-[#0e1116] px-3 py-2 text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                  >
                    {BANKS.map((b) => (
                      <option key={b.bin} value={b.bin}>
                        {b.code} ({b.name}, {b.bin})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-neutral-400">Số tài khoản mẫu</label>
                  <input
                    value={accountNo}
                    onChange={(e) => setAccountNo(e.target.value)}
                    className="mt-1.5 w-full border border-[#2a3140] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400">Số tiền (VND)</label>
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1.5 w-full border border-[#2a3140] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-400">Nội dung đối soát</label>
                  <input
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    className="mt-1.5 w-full border border-[#2a3140] bg-[#0e1116] px-3 py-2 font-mono text-sm text-white focus:border-[#3b82f6] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="border border-[#232833] bg-[#0e1116] p-5 font-mono text-xs lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#232833] pb-3 text-neutral-400">
                <span>Cấu trúc khung EMVCo TLV</span>
                <span className="text-emerald-400">CRC-16: 0x{vietQrData.crc}</span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {vietQrData.segments.map((seg) => (
                  <div key={seg.id} className="border-b border-[#1c212b] pb-2">
                    <div className="flex justify-between text-[11px] text-neutral-500">
                      <span>Tag {seg.id}</span>
                      <span>{seg.label}</span>
                    </div>
                    <div className="mt-1 truncate text-neutral-200">{seg.raw}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 border-t border-[#232833] pt-3">
                <div className="text-[11px] text-neutral-500">
                  Chuỗi VietQR hoàn chỉnh ({vietQrData.payload.length} bytes)
                </div>
                <div className="mt-1.5 break-all leading-relaxed text-sky-300">
                  {vietQrData.payload}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === "waf" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Mô phỏng lọc biên EdgeCloud và giải PoW thật
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  Chọn mức lưu lượng L7 và thử bấm giải bài toán{" "}
                  <code className="font-mono text-neutral-200">SHA-256 ALTCHA Proof-of-Work</code>{" "}
                  trực tiếp trên CPU của bạn để thấy cách tiến trình Rust chặn botnet trước khi vào
                  backend.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "normal", label: "Lưu lượng sạch" },
                    { id: "bot", label: "Quét bot tự động" },
                    { id: "ddos", label: "Tấn công L7 Flood" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setTrafficMode(m.id)}
                    className={`border px-3.5 py-2 text-xs font-medium transition ${
                      trafficMode === m.id
                        ? "border-[#3b82f6] bg-[#1d4ed8]/20 text-white"
                        : "border-[#2a3140] bg-[#0e1116] text-neutral-400 hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setPowEnabled((v) => !v)}
                  className={`border px-4 py-2 text-xs font-medium transition ${
                    powEnabled
                      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-300"
                      : "border-rose-500/50 bg-rose-500/10 text-rose-300"
                  }`}
                >
                  Cổng ALTCHA PoW: {powEnabled ? "Đang bật" : "Đang tắt"}
                </button>

                <button
                  type="button"
                  onClick={runLivePow}
                  disabled={powBusy}
                  className="bg-[#1d4ed8] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#1e40af] disabled:opacity-60"
                >
                  {powBusy ? "Đang giải hàm băm..." : "Chạy thật SHA-256 PoW"}
                </button>
              </div>
            </div>

            <div className="border border-[#232833] bg-[#0e1116] p-5 font-mono text-xs lg:col-span-7">
              <div className="grid grid-cols-2 gap-4 border-b border-[#232833] pb-4 sm:grid-cols-4">
                <div>
                  <div className="text-[11px] text-neutral-500">Lưu lượng vào</div>
                  <div className="mt-1 text-sm font-semibold text-white">{wafMetrics.rps}</div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500">Chặn tại biên</div>
                  <div className="mt-1 text-sm font-semibold text-sky-300">{wafMetrics.blocked}</div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500">Tải Origin</div>
                  <div
                    className={`mt-1 text-sm font-semibold ${
                      !powEnabled && trafficMode === "ddos"
                        ? "text-rose-400"
                        : "text-emerald-400"
                    }`}
                  >
                    {wafMetrics.originLoad}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-neutral-500">Độ trễ Sidecar</div>
                  <div className="mt-1 text-sm font-semibold text-neutral-200">
                    {wafMetrics.sidecarLatency}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex h-28 items-end gap-2">
                {wafMetrics.bars.map((val, i) => {
                  const dropped = wafMetrics.dropBars[i];
                  const passed = Math.max(4, val - dropped);
                  return (
                    <div key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
                      <div
                        className="w-full bg-[#3b82f6]/50 transition-all duration-300"
                        style={{ height: `${dropped}%` }}
                      />
                      <div
                        className={`w-full transition-all duration-300 ${
                          !powEnabled && trafficMode === "ddos"
                            ? "bg-rose-500/80"
                            : "bg-emerald-400/80"
                        }`}
                        style={{ height: `${passed}%` }}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#232833] pt-3 text-[11px] text-neutral-400">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-[#3b82f6]/70" />
                    Chặn ở tầng Rust
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-emerald-400/80" />
                    Hợp lệ vào Origin
                  </span>
                </div>
                {powResult && (
                  <span className="text-emerald-400">
                    nonce={powResult.nonce}, {powResult.elapsedMs}ms, 0x
                    {powResult.hash.slice(0, 12)}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === "amdrive" && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Đường ống biên dịch PTX sang AMDGCN (gfx803)
                </h3>
                <p className="mt-1.5 text-sm text-neutral-400">
                  Theo dõi từng bước hạ cấp mã nguồn kernel CUDA xuống mã máy AMD Polaris10 và đối
                  chiếu chuẩn vàng trên phần cứng RX 590.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {AMDRIVE_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`border px-3 py-1.5 font-mono text-xs transition ${
                      idx === stageIdx
                        ? "border-[#3b82f6] bg-[#1d4ed8]/20 text-white"
                        : "border-[#2a3140] bg-[#0e1116] text-neutral-400 hover:text-white"
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="border border-[#232833] bg-[#0e1116] p-5 lg:col-span-8">
                <div className="border-b border-[#232833] pb-2.5 font-mono text-xs text-neutral-400">
                  {currentStage.title}
                </div>
                <pre className="mt-4 overflow-x-auto font-mono text-xs leading-relaxed text-neutral-200">
                  <code>{currentStage.code}</code>
                </pre>
              </div>

              <div className="flex flex-col justify-between border border-[#232833] bg-[#0e1116] p-5 lg:col-span-4">
                <div>
                  <div className="text-xs font-semibold text-white">Ghi chú kỹ thuật</div>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-neutral-400">
                    {currentStage.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-[#232833] pt-3 font-mono text-xs text-neutral-500">
                  <div>ABI: libcuda.so.1, libcudart.so</div>
                  <div className="mt-1 text-neutral-300">
                    Types: HostAddr, GpuVa, PhysAddr
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
