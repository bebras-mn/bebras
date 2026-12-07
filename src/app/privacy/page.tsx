import type { Metadata } from "next";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { registration } from "@/config/registration";

export const metadata: Metadata = {
  title: "Нууцлалын бодлого",
  description: "Бебрас Монгол сайт хувийн мэдээлэл цуглуулдаггүй.",
};

/**
 * The separate site the registration link opens, and whether the contest link
 * opens the same site. Registration data is entered there, not here.
 */
function registrationSite() {
  if (!registration.url) return undefined;
  const host = new URL(registration.url).host;
  const contestThere =
    registration.contestUrl !== undefined &&
    new URL(registration.contestUrl).host === host;
  return { url: registration.url, host, contestThere };
}

/**
 * Privacy policy (WP1.2 C-03). It states only how this site works; the
 * organiser approves the wording before launch.
 */
export default function PrivacyPage() {
  const site = registrationSite();
  return (
    <>
      <PageBand
        title="Нууцлалын бодлого"
        lead="Энэ сайт хувийн мэдээлэл цуглуулдаггүй."
      />
      <Container className="pt-10">
        <div className="prose-mn">
          <p>
            Энэ сайтад нэвтрэх хэсэг, бөглөх маягт байхгүй. Таны нэр, утас,
            и-мэйлийг асуудаггүй.
          </p>
          {site && (
            <p>
              Цахим бүртгэл{site.contestThere ? " болон сорилго" : ""} тусдаа
              сайт болох <a href={site.url}>{site.host}</a> дээр явагдана. Тэнд
              оруулсан мэдээлэл энэ сайтад ирэхгүй, тухайн системд хадгалагдана.
            </p>
          )}
          <p>
            Жишээ бодлогын хариултыг таны төхөөрөмж дээр шалгадаг. Сонгосон
            хариулт хаашаа ч илгээгддэггүй.
          </p>
          <p>
            Хуудсыг хэдэн удаа үзсэнийг Cloudflare Web Analytics нийт тоогоор
            тоолдог. Энэ нь күүки (cookie) ашигладаггүй, хэрэглэгчийг хувь
            хүнээр нь ялгаж танихгүй.
          </p>
        </div>
      </Container>
    </>
  );
}
