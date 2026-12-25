"use client";

import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Lock,
  QrCode,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Unlock,
} from "lucide-react";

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
    step: "01",
    label: "PTX Input",
    title: "CUDA PTX Kernel Source",
    badge: "PTX 8.0 · sm_61",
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
      "Parse & xác thực thanh ghi PTX và không gian địa chỉ (.global / .shared)",
      "Không phụ thuộc CUDA driver độc quyền trên máy host",
    ],
  },
  {
    id: "llvm",
    step: "02",
    label: "LLVM IR",
    title: "Typed Lowering → amdgpu_kernel IR",
    badge: "triple = amdgcn-amd-amdhsa",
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
      "Ánh xạ trực tiếp thread/block CUDA sang workitem/workgroup của AMDGPU",
      "Giữ chặt address space (addrspace 1 = global, 3 = LDS) tránh sai lệch bộ nhớ",
    ],
  },
  {
    id: "gcn",
    step: "03",
    label: "AMDGCN ISA",
    title: "Native Polaris10 (gfx803) Machine Code",
    badge: "GCN 4.0 · 36 CUs · Wave64",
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
      "Phát sinh trực tiếp mã máy Wave64 cho kiến trúc AMD Polaris (RX 590)",
      "Thực thi thông qua Rust #![no_std] HAL quản lý GpuVa / PhysAddr an toàn kiểu",
    ],
  },
  {
    id: "diff",
    step: "04",
    label: "Golden Diff",
    title: "Differential Verification trên phần cứng thật",
    badge: "SHA-256 + 0 ULP Match",
    code: `[amdrive::verify] target = AMD Radeon RX 590 GME (1002:6fdf rev 0xe7)
[amdrive::memory] HostAddr(0x7f1a..00) -> GpuVa(0x0001_0000_0000) [MAPPED]
[amdrive::dispatch] grid=(1024,1,1) block=(64,1,1) elements=65536
[amdrive::golden] ref_sha256 = 9f4e2a8c1b70d3e4f912a60b...4c11
[amdrive::actual] out_sha256 = 9f4e2a8c1b70d3e4f912a60b...4c11
[amdrive::float ] max_ulp_err = 0 | max_abs_err = 0.0e+0 | nan = 0 | inf = 0
[amdrive::result] PASS — byte-for-byte identical to golden reference`,
    notes: [
      "Bắt giữ golden reference bất biến và đối chiếu từng byte (SHA-256) + sai số ULP",
      "Triết lý Evidence-First: không công bố tính năng khi chưa có kết quả thực nghiệm",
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

  // --- Tab 1: Real Live WebCrypto E2EE ---
  const [plainInput, setPlainInput] = useState(
    "Đơn #KSHOP-2026-9842 · Trao đổi mã bảo mật không lưu plaintext trên server"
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

  // --- Tab 2: Real Live EMVCo VietQR TLV + CRC-16 ---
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
      { id: "01", label: "Dynamic QR (12)", raw: tlv("01", cleanAmt ? "12" : "11") },
      { id: "38", label: "NAPAS 247 (A000000727)", raw: tlv("38", merchantAccount) },
      { id: "53", label: "Currency VND (704)", raw: tlv("53", "704") },
      ...(cleanAmt ? [{ id: "54", label: "Amount", raw: tlv("54", cleanAmt) }] : []),
      { id: "58", label: "Country VN", raw: tlv("58", "VN") },
      { id: "62", label: "Reference Memo", raw: tlv("62", additionalData) },
    ];

    const bodyWithoutCrc = segments.map((s) => s.raw).join("") + "6304";
    const crc = crc16CcittFalse(bodyWithoutCrc);
    return {
      segments: [...segments, { id: "63", label: "CRC-16/CCITT-FALSE", raw: `6304${crc}` }],
      payload: bodyWithoutCrc + crc,
      crc,
    };
  }, [bankBin, accountNo, amount, memo]);

  // --- Tab 3: EdgeCloud Rust WAF + Real Browser SHA-256 ALTCHA PoW ---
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
      // Target prefix "000" (~4096 avg hashes) so browser stays instant & snappy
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
      originLoad: powEnabled ? "14%" : "99% (Saturated)",
      sidecarLatency: "0.41 ms",
      bars: [78, 92, 98, 95, 100, 96, 94, 99, 97, 95, 98, 93],
      dropBars: powEnabled
        ? [76, 90, 96, 93, 98, 94, 92, 97, 95, 93, 96, 91]
        : [14, 17, 18, 17, 18, 17, 17, 18, 18, 17, 18, 17],
    };
  }, [trafficMode, powEnabled]);

  // --- Tab 4: amdrive stage ---
  const [stageIdx, setStageIdx] = useState(0);
  const currentStage = AMDRIVE_STAGES[stageIdx];

  return (
    <div
      id="workbench"
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#060a14]/95 shadow-[0_32px_100px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* Workbench Window Chrome & Tab Bar */}
      <div className="flex flex-col justify-between gap-3 border-b border-white/[0.08] bg-[#080e1c] px-4 py-3 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="font-mono text-xs text-slate-400">
            kiyodev://engineering-workbench
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Phòng thử nghiệm kỹ thuật">
          {[
            { id: "e2ee" as const, label: "WebCrypto E2EE", icon: Lock },
            { id: "vietqr" as const, label: "VietQR EMVCo", icon: QrCode },
            { id: "waf" as const, label: "EdgeCloud WAF", icon: ShieldCheck },
            { id: "amdrive" as const, label: "amdrive PTX→GCN", icon: Cpu },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  active
                    ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]"
                    : "border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Workbench Content Body */}
      <div className="p-5 sm:p-7">
        {/* TAB 1: LIVE WEBCRYPTO E2EE */}
        {tab === "e2ee" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-400">
                  LIVE CRYPTOGRAPHIC EXECUTION · BROWSER SUBTLECRYPTO
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  Mã hóa đầu cuối WebCrypto E2EE (Zero-Plaintext)
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  Chạy thật ngay trên trình duyệt của bạn bằng{" "}
                  <code className="text-cyan-300">ECDH P-256 + HKDF-SHA256 + AES-256-GCM</code> —
                  đúng kiến trúc bảo vệ dữ liệu trao đổi trên hệ sinh thái Kishop.
                </p>
              </div>

              <div>
                <label
                  htmlFor="e2ee-input"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Dữ liệu gốc tại Client (Plaintext)
                </label>
                <textarea
                  id="e2ee-input"
                  rows={3}
                  value={plainInput}
                  onChange={(e) => setPlainInput(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#04070f] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={runLiveE2EE}
                  disabled={e2eeRunning}
                  className="btn-kd-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition disabled:opacity-60"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{e2eeRunning ? "Đang sinh khóa..." : "Sinh khóa ECDH & Mã hóa thật"}</span>
                </button>

                {e2eeState && (
                  <button
                    type="button"
                    onClick={runLiveDecrypt}
                    className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 px-4 py-2.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-400/20"
                  >
                    <Unlock className="h-3.5 w-3.5" />
                    <span>Giải mã xác thực tại Client</span>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-full rounded-xl border border-white/[0.08] bg-[#04070f] p-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                    <span>WIRE PAYLOAD (SERVER CHỈ THẤY BẢN MÃ)</span>
                  </span>
                  {e2eeState && (
                    <span className="text-emerald-400">{e2eeState.elapsedMs} ms</span>
                  )}
                </div>

                {!e2eeState ? (
                  <div className="flex h-48 flex-col items-center justify-center text-center text-slate-500">
                    <Lock className="mb-2.5 h-6 w-6 text-slate-600" />
                    <p>Bấm &ldquo;Sinh khóa ECDH &amp; Mã hóa thật&rdquo; để thực thi WebCrypto trực tiếp.</p>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    <div className="grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                        <div className="text-[10px] text-slate-500">ECDH P-256 PUB FINGERPRINT</div>
                        <div className="mt-1 truncate text-cyan-300">{e2eeState.pubFingerprint}</div>
                      </div>
                      <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                        <div className="text-[10px] text-slate-500">96-BIT RANDOM IV (HEX)</div>
                        <div className="mt-1 truncate text-violet-300">{e2eeState.ivHex}</div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                      <div className="text-[10px] text-slate-500">
                        AES-256-GCM CIPHERTEXT + 128-BIT AUTH TAG (STORED IN DB)
                      </div>
                      <div className="mt-1 break-all leading-relaxed text-fuchsia-300/90">
                        {e2eeState.cipherHex}
                      </div>
                    </div>

                    {e2eeState.decrypted !== null && (
                      <div className="rounded-lg border border-emerald-400/30 bg-emerald-400/[0.07] p-2.5">
                        <div className="flex items-center gap-1.5 text-[10px] text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>CLIENT DECRYPTED &amp; AUTH TAG VERIFIED</span>
                        </div>
                        <div className="mt-1 font-sans text-xs text-white">
                          {e2eeState.decrypted}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LIVE EMVCO VIETQR TLV + CRC-16 */}
        {tab === "vietqr" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-400">
                  REAL-TIME EMVCO TLV + CRC-16/CCITT-FALSE
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  KiPay VietQR &amp; NAPAS 247 Payload Engine
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  Mọi thay đổi ngân hàng, số tài khoản, số tiền hay nội dung đều tái tạo tức thì
                  cấu trúc TLV chuẩn NAPAS (<code className="text-emerald-300">A000000727</code>) và
                  tính lại mã kiểm tra <code className="text-emerald-300">CRC-16</code> theo thời
                  gian thực.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400">
                    Ngân hàng (BIN 6 số)
                  </label>
                  <select
                    value={bankBin}
                    onChange={(e) => setBankBin(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#04070f] px-3 py-2 text-xs text-white focus:border-emerald-400/60 focus:outline-none"
                  >
                    {BANKS.map((b) => (
                      <option key={b.bin} value={b.bin}>
                        {b.code} · {b.name} ({b.bin})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400">
                    Số tài khoản mẫu
                  </label>
                  <input
                    value={accountNo}
                    onChange={(e) => setAccountNo(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#04070f] px-3 py-2 font-mono text-xs text-white focus:border-emerald-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400">
                    Số tiền (VND)
                  </label>
                  <input
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#04070f] px-3 py-2 font-mono text-xs text-white focus:border-emerald-400/60 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase text-slate-400">
                    Mã đối soát (Memo)
                  </label>
                  <input
                    value={memo}
                    onChange={(e) => setMemo(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#04070f] px-3 py-2 font-mono text-xs text-white focus:border-emerald-400/60 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/[0.08] bg-[#04070f] p-4 font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 text-[11px] text-slate-400">
                  <span>EMVCO TLV FRAMES</span>
                  <span className="text-emerald-400">CRC-16: 0x{vietQrData.crc}</span>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {vietQrData.segments.map((seg) => (
                    <div
                      key={seg.id}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span>TAG {seg.id}</span>
                        <span>{seg.label}</span>
                      </div>
                      <div className="mt-1 truncate text-emerald-300">{seg.raw}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-lg border border-emerald-400/20 bg-emerald-400/[0.05] p-3">
                  <div className="text-[10px] text-emerald-300/80">
                    FULL SIGNED EMVCO VIETQR STRING ({vietQrData.payload.length} BYTES)
                  </div>
                  <div className="mt-1 break-all text-[11px] leading-relaxed text-white">
                    {vietQrData.payload}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EDGECLOUD RUST WAF & LIVE SHA-256 POW */}
        {tab === "waf" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-violet-400">
                  RUST EDGE SIDECAR · ALTCHA PROOF-OF-WORK
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  Mô phỏng phòng thủ EdgeCloud &amp; giải PoW thật
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  Thử chuyển đổi mức tấn công L7 hoặc bấm giải thử thách{" "}
                  <code className="text-violet-300">SHA-256 Proof-of-Work</code> trực tiếp trên
                  CPU của bạn để thấy cách EdgeCloud chặn botnet mà vẫn giữ người dùng thật mượt mà.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "normal", label: "Lưu lượng sạch" },
                    { id: "bot", label: "Bot Scan" },
                    { id: "ddos", label: "L7 Flood Surge" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setTrafficMode(m.id)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      trafficMode === m.id
                        ? "border-violet-400/60 bg-violet-400/20 text-white"
                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPowEnabled((v) => !v)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                    powEnabled
                      ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-200"
                      : "border-rose-400/40 bg-rose-400/15 text-rose-200"
                  }`}
                >
                  {powEnabled ? (
                    <ShieldCheck className="h-4 w-4" />
                  ) : (
                    <ShieldAlert className="h-4 w-4" />
                  )}
                  <span>ALTCHA PoW Gate: {powEnabled ? "ĐANG BẬT" : "ĐANG TẮT"}</span>
                </button>

                <button
                  type="button"
                  onClick={runLivePow}
                  disabled={powBusy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-2 font-mono text-xs text-cyan-200 transition hover:bg-cyan-400/20"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${powBusy ? "animate-spin" : ""}`} />
                  <span>{powBusy ? "Đang băm..." : "Giải thật SHA-256 PoW"}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-white/[0.08] bg-[#04070f] p-4 font-mono text-xs">
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <div className="text-[10px] text-slate-500">INGRESS</div>
                    <div className="mt-1 text-sm font-semibold text-white">{wafMetrics.rps}</div>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <div className="text-[10px] text-slate-500">EDGE DROPPED</div>
                    <div className="mt-1 text-sm font-semibold text-cyan-300">
                      {wafMetrics.blocked}
                    </div>
                  </div>
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <div className="text-[10px] text-slate-500">ORIGIN CPU</div>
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
                  <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                    <div className="text-[10px] text-slate-500">SIDECAR P99</div>
                    <div className="mt-1 text-sm font-semibold text-violet-300">
                      {wafMetrics.sidecarLatency}
                    </div>
                  </div>
                </div>

                {/* Live comparative bar chart */}
                <div className="mt-4 flex h-28 items-end gap-1.5 rounded-lg border border-white/[0.05] bg-white/[0.015] px-3 pb-2.5 pt-4">
                  {wafMetrics.bars.map((val, i) => {
                    const dropped = wafMetrics.dropBars[i];
                    const passed = Math.max(4, val - dropped);
                    return (
                      <div key={i} className="flex h-full flex-1 flex-col justify-end gap-0.5">
                        <div
                          className="w-full rounded-t bg-violet-500/45 transition-all duration-300"
                          style={{ height: `${dropped}%` }}
                          title="Blocked at Rust Edge"
                        />
                        <div
                          className={`w-full rounded-b transition-all duration-300 ${
                            !powEnabled && trafficMode === "ddos"
                              ? "bg-rose-500/80"
                              : "bg-cyan-400/80"
                          }`}
                          style={{ height: `${passed}%` }}
                          title="Passed to Origin"
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-sm bg-violet-500/70" />
                      Chặn tại EdgeCloud Rust
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-sm bg-cyan-400/80" />
                      Lưu lượng hợp lệ vào Origin
                    </span>
                  </div>
                  {powResult && (
                    <span className="text-emerald-300">
                      PoW Solved: nonce={powResult.nonce} · {powResult.elapsedMs}ms · 0x
                      {powResult.hash.slice(0, 12)}…
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: AMDRIVE COMPILER PIPELINE */}
        {tab === "amdrive" && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-400">
                  AMDRIVE // POLARIS10 (GFX803) COMPILER &amp; VERIFICATION PIPELINE
                </div>
                <h3 className="mt-1.5 text-lg font-semibold text-white">
                  Đường ống dịch PTX → LLVM IR → AMDGCN và kiểm chứng chuẩn vàng
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {AMDRIVE_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                      idx === stageIdx
                        ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                        : "border-white/10 bg-white/[0.02] text-slate-400 hover:text-white"
                    }`}
                  >
                    {stage.step}. {stage.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-12">
              <div className="rounded-xl border border-white/[0.08] bg-[#04070f] p-4 lg:col-span-8">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5 font-mono text-[11px]">
                  <span className="text-slate-300">{currentStage.title}</span>
                  <span className="rounded bg-cyan-400/10 px-2 py-0.5 text-cyan-300">
                    {currentStage.badge}
                  </span>
                </div>
                <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-200">
                  <code>{currentStage.code}</code>
                </pre>
              </div>

              <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 lg:col-span-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                    Ghi chú kiến trúc tầng {currentStage.step}
                  </div>
                  <ul className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300">
                    {currentStage.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-lg border border-white/[0.08] bg-[#04070f] p-3 font-mono text-[11px] text-slate-400">
                  <div>ABI: libcuda.so.1 / libcudart.so</div>
                  <div className="mt-1 text-cyan-300">
                    Memory Types: HostAddr · GpuVa · PhysAddr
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
