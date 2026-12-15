import { createFileRoute } from "@tanstack/react-router";

import picCompanyHero from "../../assets/company-seed-hero.png?w=640;960;1440;2160&format=avif;webp;jpg&as=picture";
import picCompanyMessage from "../../assets/company-watering-can-balanced.png?w=480;640;960;1280&format=avif;webp;jpg&as=picture";
import {
  CompanyGrowthProvider,
  CompanySeedScene,
  WateringCanTrigger,
} from "../../components/company-growth/CompanyGrowthExperience";
import { FadeIn } from "../../components/FadeIn";
import { PageIntro } from "../../components/PageLayout";
import { Picture } from "../../components/Picture";
import { createPageMetadata } from "../../lib/metadata";
import { m } from "../../paraglide/messages";
import { getLocale } from "../../paraglide/runtime";

export const Route = createFileRoute("/company/")({
  head: () => createPageMetadata(m.common_page_company()),
  component: RouteComponent,
});

function RouteComponent() {
  const locale = getLocale();
  // Comparing two share URLs, we can see which parameter to tweak to change the language without going to the full API-key embed approach
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5046.33246884287!2d139.71038450000003!3d35.6904367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188cc2b88a5dc3%3A0xca1e50ae8b397640!2z44CSMTYwLTAwMjIgVG9reW8sIFNoaW5qdWt1IENpdHksIFNoaW5qdWt1LCAxLWNoxY1tZeKIkjM2IOaWsOWuv-esrOS4g-iRieWxseODk-ODqw!5e1!3m2!1s${locale}!2sjp!4v1797320454613!5m2!1s${locale}!2sjp`;
  return (
    <CompanyGrowthProvider>
      <main className="bg-white">
        <PageIntro
          title={m.common_page_company()}
          description={<p>{m.common_brand_tagline()}</p>}
        />
        <CompanySeedScene>
          <Picture
            picture={picCompanyHero}
            alt={m.company_hero_alt()}
            className="company-seed-image h-48 w-full object-cover md:h-96"
            priority
            sizePreset="fullWidth"
          />
        </CompanySeedScene>
        <section className="page-gutter-wide grid gap-4 py-10 md:gap-8 lg:grid-cols-[1fr_9fr_6fr] lg:py-24">
          <FadeIn>
            <p className="text-sm font-medium tracking-[0.18em] text-gray-500 uppercase whitespace-nowrap">
              {m.company_mission_label()}
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="flex flex-col gap-6 md:gap-12">
              <h2 className="text-3xl lg:text-6xl font-medium whitespace-pre-line">
                {m.company_mission_title()}
              </h2>
              <p className="text-sm lg:text-base">
                {m.company_mission_summary()}
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-sm leading-7 text-gray-600 whitespace-pre-line">
              {m.company_mission_body()}
            </p>
          </FadeIn>
          <FadeIn>
            <p className="text-sm font-medium tracking-[0.18em] text-gray-500 uppercase whitespace-nowrap">
              {m.company_vision_label()}
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="flex flex-col gap-12">
              <h2 className="text-3xl lg:text-6xl font-medium whitespace-pre-line">
                {m.company_vision_title()}
              </h2>
              <p className="text-sm lg:text-base">
                {m.company_vision_summary()}
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-sm leading-7 text-gray-600 whitespace-pre-line">
              {m.company_vision_body()}
            </p>
          </FadeIn>
        </section>
        <section className="page-gutter-wide border-t border-gray-100 py-10 lg:py-20">
          <FadeIn>
            <header>
              <h2 className="text-4xl">{m.company_message_heading()}</h2>
            </header>
          </FadeIn>
          <div className="mt-12 grid items-end gap-12 lg:grid-cols-2">
            <FadeIn direction="left" className="order-2 lg:order-1">
              <h3 className="text-2xl whitespace-pre-line">
                {m.company_message_title()}
              </h3>
              <p className="mt-8 leading-7 text-gray-800 whitespace-pre-line lg:leading-10">
                {m.company_message_body()}
              </p>
            </FadeIn>
            <FadeIn direction="right" className="order-1 lg:order-2">
              <WateringCanTrigger label={m.company_watering_action()}>
                <Picture
                  picture={picCompanyMessage}
                  alt={m.company_message_image_alt()}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                  sizePreset="twoColumn"
                />
              </WateringCanTrigger>
            </FadeIn>
          </div>
        </section>
        <section className="page-gutter-wide border-t border-gray-100 py-10 lg:py-20">
          <FadeIn>
            <header>
              <h2 className="text-4xl">{m.company_overview_heading()}</h2>
            </header>
          </FadeIn>
          <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
            <FadeIn direction="left">
              <iframe
                title={m.company_map_title()}
                src={mapUrl}
                className="h-96 w-full rounded-xl border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </FadeIn>
            <FadeIn direction="right">
              <dl className="grid grid-cols-[8rem_minmax(0,1fr)] items-start gap-x-12 gap-y-4 leading-7">
                <dt className="font-semibold">
                  {m.company_overview_capital_label()}
                </dt>
                <dd className="text-gray-700">
                  {m.company_overview_capital_value()}
                </dd>

                <dt className="font-semibold">
                  {m.company_overview_established_label()}
                </dt>
                <dd className="text-gray-700">
                  {m.company_overview_established_value()}
                </dd>

                <dt className="font-semibold">
                  {m.company_overview_address_label()}
                </dt>
                <dd className="text-gray-700">
                  {m.company_overview_address_value()}
                </dd>

                <dt className="font-semibold">
                  {m.company_overview_business_label()}
                </dt>
                <dd className="text-gray-700">
                  {m.company_overview_business_value()}
                </dd>
              </dl>
            </FadeIn>
          </div>
        </section>
      </main>
    </CompanyGrowthProvider>
  );
}
