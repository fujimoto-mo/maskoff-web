import type { CSSProperties } from "react";
import { revealDelay } from "@/components/motion/reveal-delay";
import Button from "@/components/ui/Button";
import Picture from "@/components/ui/Picture";
import SectionHeading from "@/components/ui/SectionHeading";

// 2026-12-17 一時的に DotHyphen（自社アパレルブランド）の紹介に差し替え。後で techMasKLab に戻す（戻し方はコミット履歴の直前版を参照）。
// 文言は SERVICE「アパレルコンサルティング事業」の CASE にあるブランドストーリーと同じ。"\n" で改行（whitespace-pre-line）
const TITLE = "DotHyphen";
const COPY = [
  "現状の自分（Dot）と、理想の自分（Hyphen）の間にあるギャップや焦り、願い――\nそんな感情をビジュアルに落とし込み、アイテムで表現するブランド。",
  "DHHの服を着るときだけは、理想の自分、または別の自分になれる。\nそれを “体験” として楽しめるブランドです。",
  "誰しもが「理想」を持っているけど、\n現実ではその理想から離れた場所で生きていることが多いんじゃないかと思う。",
  "私自身も「こうなりたい」と思うことが多く、\nその思いをビジュアル（ピクチャー）に落とし込んで、\n自分の身に纏えば少しでも理想に近づける気がする。",
  "そんな疑似体験をさせてくれるもの。\nなりたい自分を表現する手段として存在してくれているのが \"DotHyphen\"。",
] as const;

const rd = (i: number) => ({ "--rd": `${revealDelay(i)}ms` }) as CSSProperties;

/**
 * HOME の PRODUCT（VISION と SERVICE の間）。自社プロダクトの紹介。2026-12-17 から一時的に DotHyphen（左に写真・右に黒地パネル）。以下は techMasKLab 版の説明。
 * PC は左に画面イメージ・右に文章の 2 カラム、960px 以下は縦積み（画像 → 文章）。文章側は黒地（bg-bg-dark）のパネルで、ロゴ画像を 25% の透過で枠の端まで敷き、文字は白の太字（2026-09-16 承認。灰地に白ロゴだと本文をストロークが横切って読めなかったため）。PC は cover、960px 以下は contain。
 * @example <ProductBlock />
 */
export default function ProductBlock() {
  return (
    <section
      id="product"
      aria-labelledby="product-title"
      className="section-pad"
    >
      <div className="wrap">
        <SectionHeading en="PRODUCT" ja="自社プロダクト" id="product-title" />
        <div className="grid items-center gap-gap-cols pc:grid-cols-2 max-pc:gap-12">
          <div data-reveal="blur">
            <Picture
              src="/images/product/dothyphen.jpg"
              alt="DotHyphen のフーディーとスウェットを着た 2 人のモデル"
              sizes="(max-width: 960px) 100vw, 50vw"
              className="block w-full"
              imgClassName="h-auto w-full"
            />
          </div>
          <div className="relative flex flex-col justify-center self-stretch">
            {/* 右カラムの背景（DotHyphen 版）: 背景画像が未入稿のためチャコール（#313131、2026-12-17 指定）で塗った仮画像（dothyphen-bg.jpg）を敷き、文字は白（コントラスト比 約 12.6:1）。色は画像側に持たせ、CSS は読み込み前の下地の bg-bg-dark のまま（トークン外の色を CSS に書かない）。差し替えは同名ファイルを入れ替えて npm run images。
                画像を入れたら文字のコントラストに合わせて opacity と本文の色を調整する。装飾のため alt は空 */}
            <Picture
              src="/images/product/dothyphen-bg.jpg"
              alt=""
              sizes="(max-width: 960px) 100vw, 50vw"
              className="absolute -inset-x-6 -inset-y-10 block bg-bg-dark max-pc:-inset-x-3 max-pc:-inset-y-8"
              imgClassName="size-full object-cover"
            />
            <div className="relative">
              <h3
                data-reveal="up"
                className="font-display text-[clamp(28px,3.4vw,40px)] font-extrabold leading-[1.1] tracking-[-.04em] text-fg-invert"
              >
                {TITLE}
              </h3>
              <div className="mt-6 space-y-2 text-body leading-[2.1] font-bold text-fg-invert whitespace-pre-line">
                {COPY.map((line, i) => (
                  <p key={line} data-reveal="up" style={rd(i + 1)}>
                    {line}
                  </p>
                ))}
              </div>
              <div data-reveal="up" style={rd(COPY.length + 1)} className="mt-8">
                {/* アパレルコンサルティング事業のページの先頭へ */}
                {/* 黒地の上では黒ピルが沈むので白の縁取り（ring）を足す（techMasKLab 版と同じ） */}
                <Button href="/service/apparel-consulting/" variant="liquid" className="ring-1 ring-fg-invert/50">
                  詳しく見る
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
