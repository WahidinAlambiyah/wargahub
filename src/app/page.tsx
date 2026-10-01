import { Building2 } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-16">
      <main className="flex w-full max-w-md flex-col items-center gap-8 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
          <Building2 className="h-8 w-8 text-primary-foreground" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">WargaHub</h1>
          <p className="text-muted-foreground">
            Platform administrasi RT/RW digital
          </p>
        </div>

        <div className="grid w-full gap-3">
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm">📢 Pengumuman</CardTitle>
              <CardDescription className="text-xs">
                Informasi terbaru dari pengurus RT/RW
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm">📅 Kegiatan</CardTitle>
              <CardDescription className="text-xs">
                Jadwal kegiatan warga dan komunitas
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm">💰 Keuangan</CardTitle>
              <CardDescription className="text-xs">
                Iuran, pembayaran, dan laporan kas
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="p-4">
              <CardTitle className="text-sm">🏠 Data Rumah</CardTitle>
              <CardDescription className="text-xs">
                Catatan rumah tangga sederhana
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <p className="text-xs text-muted-foreground">
          WargaHub v0.1.0 — Sedang dalam pengembangan
        </p>
      </main>
    </div>
  );
}
