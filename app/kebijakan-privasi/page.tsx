import type { Metadata } from "next";
import { A, H2, LegalHeader, P, Toc, UL } from "@/components/legal";
import { gmailLink, shareImage, site } from "@/lib/site";

const title = "Kebijakan Privasi";
const description =
  "Kebijakan privasi Ayrus Digital Indonesia: data apa yang kami kumpulkan, cara kami memakai YouTube API Services, TikTok API, dan Meta API (Facebook, Instagram, Threads), serta cara menghapus data dan mencabut akses.";
const updated = "4 Desember 2026";
const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region}, Indonesia`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/kebijakan-privasi" },
  openGraph: { type: "website", url: `${site.url}/kebijakan-privasi`, title, description, images: [shareImage] },
};

const toc = [
  ["ringkasan", "Ringkasan"],
  ["data-dikumpulkan", "Data yang kami kumpulkan"],
  ["youtube", "Penggunaan YouTube API Services"],
  ["tiktok", "Penggunaan TikTok API"],
  ["meta", "Penggunaan Meta API (Facebook, Instagram, Threads)"],
  ["penggunaan", "Cara kami menggunakan data"],
  ["berbagi", "Berbagi data dengan pihak lain"],
  ["penyimpanan", "Penyimpanan dan keamanan"],
  ["penghapusan", "Penghapusan data dan pencabutan akses"],
  ["cookie", "Cookie dan analitik website"],
  ["hak", "Hak Anda"],
  ["perubahan", "Perubahan kebijakan"],
  ["kontak", "Kontak"],
] as const;

export default function PrivacyPolicy() {
  return (
    <>
      <LegalHeader
        title={title}
        updated={updated}
        lead={
          <>
            Halaman ini menjelaskan bagaimana {site.name} mengumpulkan, menggunakan, menyimpan, dan menghapus data,
            termasuk data yang kami akses melalui YouTube API Services dan TikTok API.
          </>
        }
      />

      <div className="container-page pb-[var(--spacing-section)]">
        <article className="mx-auto max-w-3xl">
          <Toc items={toc} />

          <H2 id="ringkasan">1. Ringkasan</H2>
          <P>
            {site.name} (&quot;Ayrus&quot;, &quot;kami&quot;) adalah software house yang beralamat di {fullAddress}.
            Kebijakan ini berlaku untuk website {site.url.replace("https://", "")}, untuk alat internal kami yang
            memublikasikan video ke channel YouTube milik kami menggunakan YouTube API Services, dan untuk layanan Ayrus
            Social Scheduler yang memungkinkan pengguna menghubungkan akun TikTok miliknya melalui TikTok API.
          </P>
          <P>
            Dengan menggunakan website atau layanan kami, Anda menyetujui praktik yang dijelaskan dalam kebijakan ini
            serta <A href="/syarat-ketentuan">Syarat dan Ketentuan</A> kami.
          </P>

          <H2 id="data-dikumpulkan">2. Data yang kami kumpulkan</H2>
          <UL
            items={[
              <>
                <strong className="text-ink">Data yang Anda kirim sendiri</strong>, misalnya nama, nomor WhatsApp,
                atau email saat Anda menghubungi kami untuk konsultasi.
              </>,
              <>
                <strong className="text-ink">Data penggunaan website</strong> yang bersifat agregat (halaman yang
                dikunjungi, jenis perangkat, perkiraan lokasi tingkat kota) melalui Google Analytics dan Google Tag
                Manager.
              </>,
              <>
                <strong className="text-ink">Data akun YouTube milik Ayrus sendiri</strong>: token otorisasi OAuth,
                ID channel, serta metadata video yang kami unggah (judul, deskripsi, tag, status privasi, dan status
                pemrosesan). Lihat bagian 3.
              </>,
              <>
                <strong className="text-ink">Data akun TikTok pengguna Ayrus Social Scheduler</strong>: token akses,
                open ID, nama tampilan, dan foto profil dari akun yang Anda hubungkan sendiri, serta status pengiriman
                video yang Anda pilih. Lihat bagian 4.
              </>,
              <>
                <strong className="text-ink">Data akun Facebook Page, Instagram, dan Threads milik Ayrus sendiri</strong>:
                token akses, ID akun dan username, serta postingan dan statistik postingan kami (views, likes, komentar,
                share, followers). Lihat bagian 5.
              </>,
            ]}
          />

          <H2 id="youtube">3. Penggunaan YouTube API Services</H2>
          <P>
            Kami menggunakan <strong className="text-ink">YouTube API Services</strong> untuk mengunggah video
            promosi dan edukasi buatan kami sendiri ke channel YouTube resmi kami,{" "}
            <A href="https://www.youtube.com/@AyrusDigitalIndonesia">Ayrus Digital Indonesia</A>. Dengan menggunakan
            fitur yang terhubung ke YouTube, Anda juga terikat pada{" "}
            <A href="https://www.youtube.com/t/terms">Persyaratan Layanan YouTube</A>, dan data yang diproses oleh
            Google tunduk pada <A href="https://policies.google.com/privacy">Kebijakan Privasi Google</A>.
          </P>
          <UL
            items={[
              <>
                Alat ini bersifat internal: hanya dipakai oleh tim Ayrus dan hanya terhubung ke satu channel milik
                kami. Tidak ada pengguna luar yang login atau menghubungkan akun YouTube mereka.
              </>,
              <>
                Data yang diakses dari YouTube hanya data channel kami sendiri: ID channel serta status dan metadata
                video yang kami unggah, untuk memastikan unggahan berhasil diproses.
              </>,
              <>
                Kami <strong className="text-ink">tidak</strong> mengakses, mengumpulkan, atau menyimpan data pengguna
                YouTube lain, termasuk komentar, subscriber, atau data penonton.
              </>,
              <>
                Kami tidak mengunduh, menyalin, atau mendistribusikan ulang konten YouTube, dan tidak menjual atau
                membagikan data API kepada pihak ketiga.
              </>,
              <>
                Setiap video baru diunggah setelah disetujui oleh pemilik bisnis.
              </>,
            ]}
          />

          <H2 id="tiktok">4. Penggunaan TikTok API</H2>
          <P>
            Layanan <strong className="text-ink">Ayrus Social Scheduler</strong> di{" "}
            <A href="/tools/tiktok">ayrusdigital.my.id/tools/tiktok</A> memakai{" "}
            <strong className="text-ink">TikTok for Developers</strong> (Login Kit dan Content Posting API) untuk
            membantu pelaku usaha kecil dan kreator mengelola konten TikTok mereka. Pengguna menghubungkan akun TikTok
            miliknya sendiri melalui Login Kit, lalu dapat memublikasikan video pilihannya langsung ke profil TikTok
            atau mengirimnya ke inbox TikTok sebagai draf, setelah memberikan izin. Penggunaan TikTok tunduk pada{" "}
            <A href="https://www.tiktok.com/legal/page/row/terms-of-service/id">Ketentuan Layanan TikTok</A> dan{" "}
            <A href="https://www.tiktok.com/legal/page/row/privacy-policy/id">Kebijakan Privasi TikTok</A>.
          </P>
          <UL
            items={[
              <>
                Akses hanya diberikan oleh pengguna sendiri lewat layar persetujuan TikTok. Izin yang diminta:{" "}
                <strong className="text-ink">user.info.basic</strong> (menampilkan akun yang terhubung),{" "}
                <strong className="text-ink">video.publish</strong> (memublikasikan video pilihan pengguna langsung ke
                profil TikTok-nya, hanya setelah pengguna meninjau video dan menekan tombol Post),{" "}
                <strong className="text-ink">video.upload</strong> (mengirim video ke inbox TikTok pengguna sebagai
                draf), serta <strong className="text-ink">user.info.stats</strong> dan{" "}
                <strong className="text-ink">video.list</strong> (menampilkan statistik akun dan video milik pengguna
                sendiri di dashboard).
              </>,
              <>
                Data yang kami simpan hanya token akses, open ID, dan nama tampilan (beserta foto profil yang
                ditampilkan), semata untuk menjalankan fitur tersebut. Statistik akun dan video hanya ditampilkan kepada
                pengguna yang bersangkutan.
              </>,
              <>
                Kami tidak pernah memublikasikan konten tanpa tindakan pengguna. Sebelum posting langsung, pengguna
                melihat pratinjau video, menulis caption, memilih siapa yang dapat menonton (tanpa pilihan bawaan),
                mengatur izin komentar, Duet, dan Stitch, serta menandai konten promosi bila ada. Video baru dikirim
                setelah pengguna menekan tombol Post. Pengguna juga dapat memilih mengirim video ke inbox TikTok sebagai
                draf dan menyelesaikannya sendiri di aplikasi TikTok.
              </>,
              <>
                Kami <strong className="text-ink">tidak</strong> mengakses, mengumpulkan, atau menyimpan data pengguna
                TikTok lain, termasuk komentar, pengikut, pesan, atau data penonton.
              </>,
              <>
                Kami tidak mengunduh atau mendistribusikan ulang konten TikTok, dan tidak menjual atau membagikan data
                TikTok kepada pihak ketiga.
              </>,
              <>
                Pengguna dapat memutus koneksi kapan saja lewat tombol Disconnect di layanan atau dengan mencabut akses
                di aplikasi TikTok (lihat bagian 9). Setelah itu token dicabut dan data TikTok pengguna kami hapus.
              </>,
            ]}
          />

          <H2 id="meta">5. Penggunaan Meta API (Facebook, Instagram, Threads)</H2>
          <P>
            Kami menggunakan <strong className="text-ink">Meta Graph API</strong> dan{" "}
            <strong className="text-ink">Threads API</strong> untuk memublikasikan konten buatan kami sendiri dan membaca
            statistiknya di Facebook Page, Instagram, dan Threads resmi kami (@ayrusdigital). Penggunaan layanan Meta
            tunduk pada <A href="https://www.facebook.com/terms">Ketentuan Meta</A> dan{" "}
            <A href="https://www.facebook.com/privacy/policy">Kebijakan Privasi Meta</A>.
          </P>
          <UL
            items={[
              <>
                Alat ini bersifat internal: hanya dipakai oleh tim Ayrus dan hanya terhubung ke akun milik kami. Tidak ada
                pengguna luar yang login atau menghubungkan akun Facebook, Instagram, atau Threads mereka.
              </>,
              <>
                Data yang diakses hanya data akun kami sendiri: ID akun, username, postingan kami, dan statistik agregat
                postingan serta akun (views, likes, komentar/balasan, share/repost, jumlah followers).
              </>,
              <>
                Kami <strong className="text-ink">tidak</strong> mengumpulkan atau menyimpan data pribadi pengguna lain,
                termasuk isi komentar, daftar pengikut, atau pesan.
              </>,
              <>
                Kami tidak menjual atau membagikan data dari Meta kepada pihak ketiga, selain penyedia layanan di bagian 7
                yang memprosesnya atas nama kami.
              </>,
              <>
                Setiap konten baru dipublikasikan setelah disetujui oleh pemilik bisnis.
              </>,
            ]}
          />

          <H2 id="penggunaan">6. Cara kami menggunakan data</H2>
          <UL
            items={[
              "Menjawab pertanyaan dan menyiapkan penawaran yang Anda minta.",
              "Mengunggah dan mengelola konten di channel YouTube, Facebook Page, Instagram, dan Threads milik Ayrus, serta memantau statistiknya.",
              "Menjalankan fitur Ayrus Social Scheduler bagi pengguna yang menghubungkan akun TikTok: menampilkan akun yang terhubung, memublikasikan video pilihan pengguna ke profil TikTok-nya atau mengirimnya ke inbox TikTok sebagai draf atas perintah pengguna, dan menampilkan statistik akun serta video pengguna di dashboard.",
              "Memahami performa website secara agregat supaya kontennya bisa kami perbaiki.",
              "Memenuhi kewajiban hukum yang berlaku di Indonesia.",
            ]}
          />
          <P>Kami tidak menjual data pribadi dan tidak memakainya untuk iklan yang dipersonalisasi.</P>

          <H2 id="berbagi">7. Berbagi data dengan pihak lain</H2>
          <P>Data hanya dibagikan sejauh diperlukan untuk menjalankan layanan:</P>
          <UL
            items={[
              <>
                <strong className="text-ink">Google LLC</strong> (YouTube, Google Analytics, Google Tag Manager)
                sebagai penyedia layanan, sesuai <A href="https://policies.google.com/privacy">Kebijakan Privasi
                Google</A>.
              </>,
              <>
                <strong className="text-ink">TikTok</strong> sebagai penyedia platform, sesuai{" "}
                <A href="https://www.tiktok.com/legal/page/row/privacy-policy/id">Kebijakan Privasi TikTok</A>.
              </>,
              <>
                <strong className="text-ink">Meta Platforms</strong> (Facebook, Instagram, Threads) sebagai penyedia
                platform, sesuai <A href="https://www.facebook.com/privacy/policy">Kebijakan Privasi Meta</A>.
              </>,
              <>
                <strong className="text-ink">Vercel</strong> sebagai penyedia hosting website.
              </>,
              <>
                Penyedia layanan yang memproses data atas nama kami untuk dashboard konten internal:{" "}
                <strong className="text-ink">Supabase</strong> (database),{" "}
                <strong className="text-ink">Rumahweb Indonesia</strong> (server), dan{" "}
                <strong className="text-ink">Anthropic</strong> (asisten AI yang membaca statistik postingan).
              </>,
              "Otoritas yang berwenang, apabila diwajibkan oleh hukum.",
            ]}
          />

          <H2 id="penyimpanan">8. Penyimpanan dan keamanan</H2>
          <UL
            items={[
              "Token akses YouTube, TikTok, dan Meta (Facebook, Instagram, Threads) disimpan di server kami dengan akses terbatas, dan diperbarui otomatis sesuai masa berlakunya. Token TikTok pengguna hanya dipakai untuk fitur yang pengguna jalankan sendiri.",
              "Metadata video kami simpan selama video tersebut masih ada di channel atau akun kami. File video lokal dihapus dari server setelah unggahan berhasil.",
              "Data kontak dari konsultasi disimpan selama masih diperlukan untuk komunikasi dan proyek, lalu dihapus bila tidak lagi dibutuhkan.",
              "Kami menerapkan langkah keamanan yang wajar, termasuk koneksi terenkripsi (HTTPS) dan pembatasan akses server.",
            ]}
          />

          <H2 id="penghapusan">9. Penghapusan data dan pencabutan akses</H2>
          <P>Anda dapat meminta penghapusan data kapan saja:</P>
          <UL
            items={[
              <>
                Kirim permintaan ke <A href={gmailLink("Permintaan Penghapusan Data")}>{site.email}</A> dengan judul
                &quot;Permintaan Penghapusan Data&quot;. Kami akan memproses dan menghapus data terkait paling lambat{" "}
                <strong className="text-ink">30 hari</strong> setelah permintaan diterima, kecuali ada kewajiban
                hukum untuk menyimpannya.
              </>,
              <>
                Akses aplikasi pihak ketiga ke akun Google dapat dicabut kapan saja melalui halaman{" "}
                <A href="https://security.google.com/settings/security/permissions">
                  Izin Keamanan Akun Google
                </A>
                . Setelah akses dicabut, alat kami tidak lagi dapat menggunakan YouTube API atas nama akun tersebut.
              </>,
              <>
                Akses aplikasi ke akun TikTok dapat dicabut di aplikasi TikTok melalui Profil → Menu → Pengaturan dan
                privasi → Keamanan dan izin → Izin aplikasi dan layanan → pilih aplikasi → Hapus akses (panduan:{" "}
                <A href="https://support.tiktok.com/id/account-and-privacy/account-privacy-settings/third-party-apps">
                  Pusat Bantuan TikTok
                </A>
                ).
              </>,
              <>
                Akses aplikasi ke akun Threads dapat dicabut di Threads melalui Pengaturan → Akun → Izin situs web; untuk
                Facebook dan Instagram melalui Pengaturan → Aplikasi dan situs web (panduan:{" "}
                <A href="https://www.facebook.com/help/218345114850283">Pusat Bantuan Facebook</A>).
              </>,
              <>
                Bila akses dicabut, token dan data yang kami peroleh melalui YouTube API Services, TikTok API, atau Meta API
                kami hapus paling lambat 7 hari setelahnya.
              </>,
            ]}
          />

          <H2 id="cookie">10. Cookie dan analitik website</H2>
          <P>
            Website ini memakai cookie dari Google Analytics dan Google Tag Manager untuk mengukur kunjungan secara
            agregat. Anda dapat menolak atau menghapus cookie melalui pengaturan browser, atau memasang{" "}
            <A href="https://tools.google.com/dlpage/gaoptout">Google Analytics Opt-out Add-on</A>.
          </P>

          <H2 id="hak">11. Hak Anda</H2>
          <P>
            Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, Anda berhak meminta akses,
            koreksi, dan penghapusan data pribadi Anda, serta menarik persetujuan pemrosesan data. Hubungi kami
            melalui kontak di bawah untuk menggunakan hak tersebut.
          </P>

          <H2 id="perubahan">12. Perubahan kebijakan</H2>
          <P>
            Kebijakan ini dapat kami perbarui sewaktu-waktu. Tanggal &quot;Terakhir diperbarui&quot; di bagian atas
            halaman akan selalu menunjukkan versi terbaru.
          </P>

          <H2 id="kontak">13. Kontak</H2>
          <P>Pertanyaan atau permintaan terkait privasi dapat dikirim ke:</P>
          <UL
            items={[
              <>
                <strong className="text-ink">{site.name}</strong>
              </>,
              <>
                Email: <A href={gmailLink("Pertanyaan Privasi")}>{site.email}</A>
              </>,
              <>Alamat: {fullAddress}</>,
            ]}
          />
        </article>
      </div>
    </>
  );
}
