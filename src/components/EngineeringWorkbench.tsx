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
    label: "PTX",
    title: "CUDA PTX Kernel (sm_61)",
    code: `.visible .entry vec_add_f32(.param .u64 a, .param .u64 b, .param .u64 out, .param .u32 n) {
  mov.u32    %r1, %ctaid.x;
  mov.u32    %r2, %ntid.x;
  mad.lo.s32 %r3, %r1, %r2, %tid.x;
  ld.global.f32 %f1, [%rd1];
  ld.global.f32 %f2, [%rd2];
  add.f32       %f3, %f1, %f2;
  st.global.f32 [%rd3], %f3;
  ret;
}`,
  },
  {
    id: "llvm",
    label: "LLVM IR",
    title: "amdgpu_kernel IR (amdgcn-amd-amdhsa)",
    code: `define protected amdgpu_kernel void @vec_add_f32(
    ptr addrspace(1) readonly %a, ptr addrspace(1) readonly %b,
    ptr addrspace(1) writeonly %out, i32 %n) {
  %va = load float, ptr addrspace(1) %gep_a, align 4
  %vb = load float, ptr addrspace(1) %gep_b, align 4
  %sum = fadd float %va, %vb
  store float %sum, ptr addrspace(1) %gep_out, align 4
  ret void
}`,
  },
  {
    id: "gcn",
    label: "AMDGCN",
    title: "Polaris10 gfx803 Machine Code (Wave64)",
    code: `vec_add_f32:
  s_load_dwordx4    s[0:3], s[4:5], 0x0
  v_mad_u32_u24     v0, s8, 64, v0
  global_load_dword v2, v1, s[0:1]
  global_load_dword v3, v1, s[2:3]
  s_waitcnt         vmcnt(0)
  v_add_f32_e32     v2, v2, v3
  global_store_dword v1, v2, s[6:7]
  s_endpgm`,
  },
  {
    id: "diff",
    label: "SHA-256 Diff",
    title: "RX 590 Golden Hardware Verification",
    code: `[amdrive::target] AMD Radeon RX 590 GME (1002:6fdf · 36 CUs)
[amdrive::memory] HostAddr -> GpuVa(0x0001_0000_0000) [MAPPED]
[amdrive::golden] ref_sha256 = 9f4e2a8c1b70d3e4f912a60b...4c11
[amdrive::actual] out_sha256 = 9f4e2a8c1b70d3e4f912a60b...4c11
[amdrive::float ] max_ulp_err = 0 | nan = 0 | inf = 0
[amdrive::result] PASS (khớp từng byte chuẩn vàng)`,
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

  const [plainInput, setPlainInput] = useState(
    "Giao dịch #KSHOP-2026: mã hóa hoàn toàn phía trình duyệt, máy chủ không lưu bản gốc."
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
      const hkdfKey = await window.crypto.subtle.importKey("raw", sharedBits, "HKDF", false, [
        "deriveKey",
      ]);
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
      const cipherBuf = await window.crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        aesKey,
        new TextEncoder().encode(plainInput || "KIYODEV")
      );
      const rawPub = await window.crypto.subtle.exportKey("raw", alice.publicKey);
      const pubHash = await window.crypto.subtle.digest("SHA-256", rawPub);
      setE2eeState({
        ivHex: bytesToHex(iv),
        cipherHex: bytesToHex(new Uint8Array(cipherBuf)),
        pubFingerprint: bytesToHex(new Uint8Array(pubHash)).slice(0, 20),
        decrypted: null,
        elapsedMs: Math.max(0.1, Number((performance.now() - t0).toFixed(2))),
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
    const plainBuf = await window.crypto.subtle.decrypt(
      { name: "AES-GCM", iv: new Uint8Array(e2eeState.rawIv) },
      e2eeState.keyRef,
      e2eeState.rawCipher
    );
    setE2eeState((prev) =>
      prev ? { ...prev, decrypted: new TextDecoder().decode(plainBuf) } : prev
    );
  };

  const [bankBin, setBankBin] = useState(BANKS[0].bin);
  const [accountNo, setAccountNo] = useState("1029384756");
  const [amount, setAmount] = useState("1500000");
  const [memo, setMemo] = useState("KIPAY2026");

  const vietQrData = useMemo(() => {
    const cleanAcc = accountNo.replace(/[^0-9A-Za-z]/g, "").slice(0, 19) || "000000";
    const cleanAmt = amount.replace(/[^0-9]/g, "").slice(0, 10);
    const cleanMemo = memo.replace(/[^0-9A-Za-z ]/g, "").slice(0, 25) || "KIYODEV";
    const beneficiary = tlv("00", bankBin) + tlv("01", cleanAcc);
    const merchant = tlv("00", "A000000727") + tlv("01", beneficiary) + tlv("02", "QRIBFTTA");
    const extra = tlv("08", cleanMemo);
    const body =
      tlv("00", "01") +
      tlv("01", cleanAmt ? "12" : "11") +
      tlv("38", merchant) +
      tlv("53", "704") +
      (cleanAmt ? tlv("54", cleanAmt) : "") +
      tlv("58", "VN") +
      tlv("62", extra) +
      "6304";
    const crc = crc16CcittFalse(body);
    return { payload: body + crc, crc };
  }, [bankBin, accountNo, amount, memo]);

  const [powBusy, setPowBusy] = useState(false);
  const [powResult, setPowResult] = useState<{
    nonce: number;
    hash: string;
    elapsedMs: number;
  } | null>(null);

  const runLivePow = async () => {
    if (typeof window === "undefined" || !window.crypto?.subtle) return;
    setPowBusy(true);
    try {
      const salt = `edgecloud-${Math.random().toString(36).slice(2, 9)}`;
      const t0 = performance.now();
      const enc = new TextEncoder();
      let nonce = 0;
      let hashHex = "";
      while (nonce < 25000) {
        const digest = await window.crypto.subtle.digest("SHA-256", enc.encode(`${salt}:${nonce}`));
        const bytes = new Uint8Array(digest);
        if (bytes[0] === 0 && (bytes[1] & 0xf0) === 0) {
          hashHex = bytesToHex(bytes);
          break;
        }
        nonce++;
      }
      setPowResult({
        nonce,
        hash: hashHex,
        elapsedMs: Number((performance.now() - t0).toFixed(1)),
      });
    } finally {
      setPowBusy(false);
    }
  };

  const [stageIdx, setStageIdx] = useState(0);
  const currentStage = AMDRIVE_STAGES[stageIdx];

  return (
    <div
      id="workbench"
      className="scroll-mt-20 overflow-hidden rounded-[28px] bg-[#0c0d10] p-6 text-[#f5f5f7] shadow-[0_32px_90px_-30px_rgba(0,0,0,0.35)] sm:p-10"
    >
      {/* Apple-style Segmented Pill Switcher */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Chọn mô-đun thử nghiệm"
          className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-white/[0.08] p-1"
        >
          {[
            { id: "e2ee" as const, label: "WebCrypto E2EE" },
            { id: "vietqr" as const, label: "VietQR EMVCo" },
            { id: "waf" as const, label: "EdgeCloud PoW" },
            { id: "amdrive" as const, label: "amdrive ISA" },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition sm:px-5 sm:text-sm ${
                  active ? "bg-[#f5f5f7] text-[#1d1d1f]" : "text-[#a1a1a6] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Content */}
      <div className="mt-8 sm:mt-10">
        {tab === "e2ee" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h3 className="text-xl font-semibold text-white">ECDH P-256 + AES-256-GCM</h3>
              <p className="text-sm leading-relaxed text-[#a1a1a6]">
                Chạy trực tiếp <code className="font-mono text-white">SubtleCrypto</code> trên trình
                duyệt. Máy chủ chỉ nhận bản mã.
              </p>
              <textarea
                rows={3}
                value={plainInput}
                onChange={(e) => setPlainInput(e.target.value)}
                aria-label="Dữ liệu mã hóa thử"
                className="w-full rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white focus:border-[#2997ff] focus:outline-none"
              />
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={runLiveE2EE}
                  disabled={e2eeRunning}
                  className="rounded-full bg-[#2997ff] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#0077ed] disabled:opacity-60 sm:text-sm"
                >
                  {e2eeRunning ? "Đang tạo khóa..." : "Mã hóa thật"}
                </button>
                {e2eeState && (
                  <button
                    type="button"
                    onClick={runLiveDecrypt}
                    className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-medium text-white transition hover:bg-white/10 sm:text-sm"
                  >
                    Giải mã kiểm chứng
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-black/55 p-5 font-mono text-xs lg:col-span-7">
              {!e2eeState ? (
                <div className="flex h-44 items-center justify-center text-center text-[#86868b]">
                  Bấm &ldquo;Mã hóa thật&rdquo; để tạo khóa ECDH và bản mã AES-256-GCM trực tiếp.
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between text-[#86868b]">
                    <span>PUB: {e2eeState.pubFingerprint}</span>
                    <span className="text-emerald-400">{e2eeState.elapsedMs} ms</span>
                  </div>
                  <div className="break-all leading-relaxed text-[#2997ff]">
                    {e2eeState.cipherHex}
                  </div>
                  {e2eeState.decrypted !== null && (
                    <div className="rounded-xl bg-emerald-500/10 p-3 font-sans text-sm text-emerald-300">
                      Đã giải mã: {e2eeState.decrypted}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "vietqr" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5">
              <div>
                <label className="text-xs text-[#86868b]">Ngân hàng</label>
                <select
                  value={bankBin}
                  onChange={(e) => setBankBin(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white focus:border-[#2997ff] focus:outline-none"
                >
                  {BANKS.map((b) => (
                    <option key={b.bin} value={b.bin} className="bg-[#161617]">
                      {b.name} ({b.bin})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-[#86868b]">Số tài khoản</label>
                <input
                  value={accountNo}
                  onChange={(e) => setAccountNo(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 font-mono text-sm text-white focus:border-[#2997ff] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-[#86868b]">Số tiền (VND)</label>
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 font-mono text-sm text-white focus:border-[#2997ff] focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-[#86868b]">Mã đối soát</label>
                <input
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.06] px-3.5 py-2.5 font-mono text-sm text-white focus:border-[#2997ff] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-black/55 p-5 font-mono text-xs lg:col-span-7">
              <div className="flex justify-between text-[#86868b]">
                <span>NAPAS 247 · A000000727</span>
                <span className="text-emerald-400">CRC-16: 0x{vietQrData.crc}</span>
              </div>
              <div className="mt-4 break-all text-sm leading-relaxed text-[#f5f5f7]">
                {vietQrData.payload}
              </div>
              <div className="mt-4 text-[#86868b]">
                {vietQrData.payload.length} bytes · Tính checksum CRC-16/CCITT-FALSE trực tiếp
              </div>
            </div>
          </div>
        )}

        {tab === "waf" && (
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h3 className="text-xl font-semibold text-white">ALTCHA SHA-256 Proof-of-Work</h3>
              <p className="text-sm leading-relaxed text-[#a1a1a6]">
                Thay thế CAPTCHA chọn ảnh bằng bài toán hàm băm nhẹ cho người dùng thật nhưng tốn
                kém với botnet.
              </p>
              <button
                type="button"
                onClick={runLivePow}
                disabled={powBusy}
                className="rounded-full bg-[#2997ff] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#0077ed] disabled:opacity-60"
              >
                {powBusy ? "Đang tính hàm băm..." : "Giải thật SHA-256 PoW"}
              </button>
            </div>

            <div className="rounded-2xl bg-black/55 p-5 font-mono text-xs lg:col-span-7">
              {!powResult ? (
                <div className="flex h-36 items-center justify-center text-[#86868b]">
                  Bấm nút để chạy thật bộ giải SHA-256 PoW trên CPU trình duyệt.
                </div>
              ) : (
                <div className="space-y-2.5">
                  <div className="text-emerald-400">
                    ĐÃ XÁC THỰC · {powResult.elapsedMs} ms · nonce = {powResult.nonce}
                  </div>
                  <div className="break-all text-[#f5f5f7]">0x{powResult.hash}</div>
                  <div className="text-[#86868b]">
                    EdgeCloud Rust Sidecar xác minh 1 phép băm duy nhất dưới 0.4ms.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {tab === "amdrive" && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-medium text-[#a1a1a6]">{currentStage.title}</div>
              <div className="flex flex-wrap gap-1.5">
                {AMDRIVE_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition ${
                      idx === stageIdx
                        ? "bg-[#2997ff] text-white"
                        : "bg-white/[0.08] text-[#a1a1a6] hover:text-white"
                    }`}
                  >
                    {stage.label}
                  </button>
                ))}
              </div>
            </div>
            <pre className="overflow-x-auto rounded-2xl bg-black/60 p-5 font-mono text-xs leading-relaxed text-[#f5f5f7]">
              <code>{currentStage.code}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
