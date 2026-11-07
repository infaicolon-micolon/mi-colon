import { NextResponse } from 'next/server';

export async function GET() {
  const assetLinks = [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "app.vercel.mi_colon_er.twa",
        sha256_cert_fingerprints: [
          "E8:EE:03:F2:45:F8:27:3A:44:29:9A:F3:D6:56:59:22:C1:ED:FD:77:99:67:DD:2B:B2:74:2E:04:3F:BB:C7:D3",
          "15:8D:A1:A3:5B:7E:A0:CD:91:30:E5:82:F1:E2:2F:F0:7B:40:6D:9A:14:56:74:46:4C:A2:1A:AC:1D:3F:D9:42"
        ]
      }
    }
  ];

  return NextResponse.json(assetLinks, {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-cache, no-store, must-revalidate',
    },
  });
}
