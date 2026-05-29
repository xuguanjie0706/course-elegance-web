'use client'

import MentorCarousel from '@/components/MentorCarousel'
import PhotoGallerySection from '@/components/PhotoGallerySection'
import SectionTitleOrnament from '@/components/SectionTitleOrnament'

const img202605260524141 = "https://www.figma.com/api/mcp/asset/f6b7884a-7fa4-4894-b72c-a519155346aa";
const imgImage141 = "https://www.figma.com/api/mcp/asset/534ce254-7a87-4011-ae58-28029b670d62";
const imgLayer11 = "https://www.figma.com/api/mcp/asset/78b2cbf2-497e-42e9-bab0-f92e42f184fd";
const imgEllipse12 = "https://www.figma.com/api/mcp/asset/c0e50a75-086d-4a5a-901e-2f1f32a62b14";
const imgEllipse16 = "https://www.figma.com/api/mcp/asset/2d742528-0b52-4def-9d78-eab5ce59319d";
const img1765582651 = "https://www.figma.com/api/mcp/asset/bba60469-cdc3-4c2d-9f43-0d8cb9a5915f";
const imgPolygon5 = "https://www.figma.com/api/mcp/asset/8864497a-cda2-4721-936e-fde6b60a53da";
const imgVector3 = "https://www.figma.com/api/mcp/asset/a0d528cb-eca0-4ea5-9c03-322c05354031";
const imgVector2 = "https://www.figma.com/api/mcp/asset/916f7acd-9593-4812-af12-fa2667bacbea";
const imgVector4 = "https://www.figma.com/api/mcp/asset/88cf2f62-dee7-4bf3-9c86-673960c26938";
const imgEllipse20 = "https://www.figma.com/api/mcp/asset/f6e2cf06-ebe8-4246-8a1d-eb450e7465ae";
const imgEllipse21 = "https://www.figma.com/api/mcp/asset/6497f0f3-6d4d-4846-befc-21a1727ce122";
const imgEllipse22 = "https://www.figma.com/api/mcp/asset/d04cf3a7-75b0-4509-bac3-3700a1b506f7";
const imgEllipse23 = "https://www.figma.com/api/mcp/asset/52a0fa23-a5fa-4a3e-ba3c-591394835f19";
const imgVector = "https://www.figma.com/api/mcp/asset/1c09237b-6509-497e-8a5e-a3f7236d967b";
const imgVector1 = "https://www.figma.com/api/mcp/asset/8dd11784-b339-4c24-a3af-467d6f5db146";
const imgEllipse9 = "https://www.figma.com/api/mcp/asset/7d65979c-55f8-44df-9b11-e347f6c70661";
const imgEllipse10 = "https://www.figma.com/api/mcp/asset/80d81a7b-03a6-41c7-8b44-3ea9cd49c9d8";
const imgGroup2328 = "https://www.figma.com/api/mcp/asset/85198bfb-21d0-4e41-a9eb-2a5deb625210";
const imgEllipse5 = "https://www.figma.com/api/mcp/asset/a656ac7b-db36-4e7f-8c0b-756cf614764f";
const imgEllipse11 = "https://www.figma.com/api/mcp/asset/14b1d7f4-7b72-48fe-b8db-0bce52ea7028";
const imgEllipse6 = "https://www.figma.com/api/mcp/asset/3b568c25-2623-4cf2-8c6d-93a9a64bd337";
const imgEllipse8 = "https://www.figma.com/api/mcp/asset/551a00c1-39b2-4ac7-b231-7c751cefcda3";
const imgEllipse7 = "https://www.figma.com/api/mcp/asset/32502c47-83ec-4847-b0ad-3b355437b381";
const imgEllipse13 = "https://www.figma.com/api/mcp/asset/52540fae-64aa-42a8-b7f2-d82a1afce7bb";
const imgEllipse14 = "https://www.figma.com/api/mcp/asset/4cb927ee-4ed9-4fe5-ab30-8b78022502ed";
const imgEllipse15 = "https://www.figma.com/api/mcp/asset/98f4eb73-e0ec-438e-87cf-6308712902f0";
const imgVector5 = "https://www.figma.com/api/mcp/asset/1f6ede40-6206-41df-bc6e-afa473656418";
const imgVector6 = "https://www.figma.com/api/mcp/asset/664d7d91-baca-4650-a2e2-b830ab476f39";
const imgVector7 = "https://www.figma.com/api/mcp/asset/3a72a0db-8cb1-4f7b-8159-b1882670e742";
const imgVector8 = "https://www.figma.com/api/mcp/asset/ef8e0c7f-c7c2-4268-80b5-67d309610bc0";
const imgVector9 = "https://www.figma.com/api/mcp/asset/8115e399-11ab-4013-a968-4bcbe871d901";
const imgVector10 = "https://www.figma.com/api/mcp/asset/f00239cc-1db4-428c-8e2a-30365c10e3c1";
const imgVector11 = "https://www.figma.com/api/mcp/asset/dc34b6f8-5141-4e15-9464-a20c4ea04e77";
const imgVector12 = "https://www.figma.com/api/mcp/asset/fb95bdae-8648-4297-ba70-e4e0218dad39";
const imgSubtract = "https://www.figma.com/api/mcp/asset/284ec805-acbd-4bc9-854e-f4e3e02c8e10";
const imgRectangle3 = "https://www.figma.com/api/mcp/asset/f334f297-6df7-453f-aec4-2ee34d382a3d";
const imgVector23 = "https://www.figma.com/api/mcp/asset/d71bdc94-d905-4e90-a8d6-7141da5a8e4e";
const imgVector24 = "https://www.figma.com/api/mcp/asset/cf4e328a-97e2-4bf5-bc4d-9f7d0477d271";
const imgVector25 = "https://www.figma.com/api/mcp/asset/1844d397-9a21-4a53-83f7-a467635a94c9";
const imgSubtract1 = "https://www.figma.com/api/mcp/asset/28e14736-30f3-42b5-9b4f-079d4ea211ed";
const imgSubtract2 = "https://www.figma.com/api/mcp/asset/54d243bb-6e1d-4632-a80a-5a06b2cf6a43";
const imgSubtract3 = "https://www.figma.com/api/mcp/asset/6b959707-e03d-42c3-bbe5-91cef3122f8f";
const imgSubtract4 = "https://www.figma.com/api/mcp/asset/b0b4e4c0-0bf9-4abd-bbbd-8636fb9ed65b";
const imgSubtract5 = "https://www.figma.com/api/mcp/asset/df2af461-14e1-4805-89fc-f7fa1b0029e9";
const imgSubtract6 = "https://www.figma.com/api/mcp/asset/a4c6da10-7da8-46e4-85ab-7bb81f8cec05";

function Frame2296({ className }: { className?: string }) {
  return (
    <div className={className || "h-[34.657px] relative w-[95px]"} data-node-id="1:237">
      <div className="absolute contents left-0 top-0" data-node-id="1:238">
        <div className="absolute border border-[#9d774e] border-solid h-[34.657px] left-0 pointer-events-none rounded-[2.446px] top-0 w-[95px]" data-node-id="1:239">
          <div aria-hidden="true" className="absolute backdrop-blur-[19.367px] bg-[rgba(0,0,0,0.1)] inset-0 rounded-[2.446px]" />
          <div className="absolute inset-[-1px] rounded-[inherit] shadow-[inset_0.815px_0.815px_3.262px_0px_rgba(255,255,255,0.3),inset_-0.815px_-0.815px_1.631px_0px_rgba(255,255,255,0.5)]" />
        </div>
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute bg-clip-text bg-gradient-to-r flex flex-col font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] from-[#ffeede] justify-center leading-[0] left-[48px] not-italic text-[14px] text-[transparent] text-center to-[#b4885d] top-[17.39px] whitespace-nowrap" data-node-id="1:240">
          <p className="leading-[24.973px]">探索更多</p>
        </div>
      </div>
    </div>
  );
}

function SectionTitleBlock({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <div className="[word-break:break-word] bg-clip-text bg-gradient-to-r flex flex-col font-['Alibaba_PuHuiTi_3.0:105_Heavy'] from-[#ffeede] justify-center not-italic text-[40px] text-[transparent] to-[#b4885d]">
        <p className="leading-[normal]">{title}</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] justify-center not-italic text-[#cfaa83] text-[18px]">
        {children}
      </div>
      <SectionTitleOrnament />
    </div>
  )
}

export default function CourseElegancePage() {
  return (
    <div className="relative min-h-[3445px] w-full max-w-[1440px] overflow-x-clip bg-[#0c1116]" data-node-id="1:1473" data-name="menu3-课程风范">
      <div className="absolute contents left-0 top-[10800px] hidden" aria-hidden data-node-id="1:1474">
        <div className="absolute bg-[#0c1116] h-[36px] left-0 top-[10800px] w-[1440px]" data-node-id="1:1475" />
        <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Alibaba_PuHuiTi_3.0:55_Regular'] justify-center leading-[0] left-[689.5px] not-italic text-[10px] text-center text-white top-[10818px] whitespace-nowrap" data-node-id="1:1476">
          <p className="leading-[normal]">© 2024 君智战略咨询 · 三角锥课程系统</p>
        </div>
      </div>
      <div className="absolute flex h-[968.278px] items-center justify-center left-[-631px] mix-blend-screen top-[-378px] w-[1195.39px]">
        <div className="flex-none rotate-[114.5deg]">
          <div className="h-[1046px] relative w-[587.33px]" data-node-id="1:1477">
            <div className="absolute inset-[-19.12%_-27.35%_5.88%_-27.35%]">
              <img alt="" className="block max-w-none size-full" src={imgPolygon5} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents h-[513.411px] left-[436px] top-[-257px] w-[1040.702px]" data-node-id="1:1478">
        <div className="absolute flex h-[335.405px] items-center justify-center left-[473.92px] mix-blend-screen top-[-189.71px] w-[935.875px]">
          <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
            <div className="h-[919.849px] opacity-54 relative w-[172.497px]" data-node-id="1:1479">
              <div className="absolute inset-[-6.41%_-34.17%]">
                <img alt="" className="block max-w-none size-full" src={imgVector3} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[507.684px] items-center justify-center left-[445.85px] mix-blend-screen top-[-254.14px] w-[1021px]">
          <div className="-scale-y-100 flex-none rotate-[-103.57deg]">
            <div className="h-[981.451px] opacity-54 relative w-[285.316px]" data-node-id="1:1480">
              <div className="absolute inset-[-6.01%_-20.66%]">
                <img alt="" className="block max-w-none size-full" src={imgVector2} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[335.405px] items-center justify-center left-[473.92px] top-[-189.71px] w-[935.875px]">
          <div className="-scale-y-100 flex-none rotate-[-100.38deg]">
            <div className="h-[919.849px] opacity-54 relative w-[172.497px]" data-node-id="1:1481">
              <div className="absolute inset-[-6.41%_-34.17%]">
                <img alt="" className="block max-w-none size-full" src={imgVector4} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[546.124px] items-center justify-center left-[942px] mix-blend-screen top-[-107px] w-[730.475px]">
        <div className="flex-none rotate-[-32.62deg]">
          <div className="h-[158.061px] relative w-[766.118px]" data-node-id="1:1482">
            <div className="absolute inset-[-63.27%_-13.05%]">
              <img alt="" className="block max-w-none size-full" src={imgEllipse20} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[-145px] top-[791px]" data-node-id="1:1483">
        <div className="absolute flex h-[470.536px] items-center justify-center left-[-145px] mix-blend-screen top-[791px] w-[575.133px]">
          <div className="flex-none rotate-[-32.62deg]">
            <div className="h-[206px] relative w-[551px]" data-node-id="1:1484">
              <div className="absolute inset-[-97.09%_-36.3%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse21} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[255.578px] items-center justify-center left-[-70px] mix-blend-screen top-[886px] w-[357.741px]">
          <div className="flex-none rotate-[-32.62deg]">
            <div className="h-[53.516px] relative w-[390.489px]" data-node-id="1:1485">
              <div className="absolute inset-[-373.72%_-51.22%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse22} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[246.152px] items-center justify-center left-[-70px] mix-blend-plus-lighter top-[886px] w-[351.708px]">
          <div className="flex-none rotate-[-32.62deg]">
            <div className="h-[42.325px] relative w-[390.489px]" data-node-id="1:1486">
              <div className="absolute inset-[-236.27%_-25.61%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse23} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 flex flex-col">
        <section className="flex flex-col items-center px-4 pt-[53px]">
          <SectionTitleBlock title="精彩掠影">
            <p className="leading-[normal] mb-0">每一个瞬间，都是一群和你一样的人，</p>
            <p className="leading-[normal]">如何思考、如何突破、如何并肩</p>
          </SectionTitleBlock>
          <div className="mt-[64px] w-full max-w-[1042px]">
            <PhotoGallerySection />
          </div>
        </section>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] h-[191.746px] items-center leading-[0] left-[523px] top-[1159px] w-[397px]" data-node-id="1:1550">
        <div className="[word-break:break-word] bg-clip-text bg-gradient-to-r flex flex-col font-['Alibaba_PuHuiTi_3.0:105_Heavy'] from-[#ffeede] justify-center min-w-full not-italic relative shrink-0 text-[40px] text-[transparent] text-center to-[#b4885d] w-[min-content]" data-node-id="I1:1550;79:12081">
          <p className="leading-[normal]">金句启思</p>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] justify-center min-w-full not-italic relative shrink-0 text-[#cfaa83] text-[18px] text-center w-[min-content]" data-node-id="I1:1550;79:12088">
          <p className="leading-[normal]">站在前人肩膀上，助你看得更远。</p>
        </div>
        <SectionTitleOrnament className="relative shrink-0" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[20px] h-[191.746px] items-center leading-[0] left-[500px] top-[3102px] w-[397px]" data-node-id="1:1551">
        <div className="[word-break:break-word] bg-clip-text bg-gradient-to-r flex flex-col font-['Alibaba_PuHuiTi_3.0:105_Heavy'] from-[#ffeede] justify-center min-w-full not-italic relative shrink-0 text-[40px] text-[transparent] text-center to-[#b4885d] w-[min-content]" data-node-id="I1:1551;79:12081">
          <p className="leading-[normal]">荣誉勋章</p>
        </div>
        <div className="[word-break:break-word] flex flex-col font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] justify-center min-w-full not-italic relative shrink-0 text-[#cfaa83] text-[18px] text-center w-[min-content]" data-node-id="I1:1551;79:12088">
          <p className="leading-[normal] mb-0">不是给别人看的荣誉</p>
          <p className="leading-[normal]">是给自己完成一次突破留下的纪念</p>
        </div>
        <SectionTitleOrnament className="relative shrink-0" />
      </div>
      <Frame2296 className="absolute h-[34.657px] left-[673px] top-[2148px] w-[95px]" />
      <div className="absolute h-[190px] left-[268px] top-[3624px] w-[882.001px]" data-node-id="1:1554">
        <div className="absolute inset-[0_-6.8%_-31.58%_-6.8%]">
          <img alt="" className="block max-w-none size-full" src={imgGroup2328} />
        </div>
      </div>
      <div className="absolute h-[303px] left-[461px] top-[3367px] w-[225px]" data-node-id="1:1558" data-name="image 14 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage141} />
      </div>
      <div className="absolute h-[326px] left-[726px] top-[3344px] w-[236px]" data-node-id="1:1559" data-name="Layer 1 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgLayer11} />
      </div>
      <div className="absolute contents h-[883.832px] left-[-229px] top-[3073px] w-[919.08px]" data-node-id="1:1560">
        <div className="absolute flex h-[728.366px] items-center justify-center left-[-227.05px] mix-blend-screen top-[3199.91px] w-[738.746px]">
          <div className="flex-none rotate-[45.48deg]">
            <div className="h-[954.961px] opacity-80 relative w-[82.481px]" data-node-id="1:1561">
              <div className="absolute inset-[-10.47%_-121.24%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse5} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[787.184px] items-center justify-center left-[-89.58px] mix-blend-screen top-[3100px] w-[776.354px]">
          <div className="flex-none rotate-[44.47deg]">
            <div className="h-[963.151px] opacity-80 relative w-[142.486px]" data-node-id="1:1562">
              <div className="absolute inset-[-10.38%_-70.18%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse11} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[728.366px] items-center justify-center left-[-196.25px] mix-blend-screen top-[3185.07px] w-[738.746px]">
          <div className="flex-none rotate-[45.48deg]">
            <div className="h-[954.961px] opacity-80 relative w-[82.481px]" data-node-id="1:1563">
              <div className="absolute inset-[-10.47%_-121.24%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse6} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[728.366px] items-center justify-center left-[-200.79px] top-[3184.91px] w-[738.746px]">
          <div className="flex-none rotate-[45.48deg]">
            <div className="h-[954.961px] opacity-80 relative w-[82.481px]" data-node-id="1:1564">
              <div className="absolute inset-[-10.47%_-121.24%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse8} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[280.642px] items-center justify-center left-[-129.02px] mix-blend-plus-lighter top-[3552.16px] w-[284.407px]">
          <div className="flex-none rotate-[45.48deg]">
            <div className="h-[357.996px] opacity-58 relative w-[41.569px]" data-node-id="1:1565">
              <div className="absolute inset-[-27.93%_-240.57%]">
                <img alt="" className="block max-w-none size-full" height="557.996" src={imgEllipse12} width="241.569" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents h-[681.876px] left-[675px] top-[984.87px] w-[1032.08px]" data-node-id="1:1566">
        <div className="absolute flex h-[544.698px] items-center justify-center left-[676.48px] mix-blend-screen top-[1089.64px] w-[830.227px]">
          <div className="flex-none rotate-[34.36deg] scale-y-92 skew-x-[-22.47deg]">
            <div className="h-[912.575px] opacity-80 relative w-[80.402px]" data-node-id="1:1567">
              <div className="absolute inset-[-10.96%_-124.38%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse7} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[589.983px] items-center justify-center left-[831.37px] mix-blend-screen top-[1015.51px] w-[873.195px]">
          <div className="flex-none rotate-[33.45deg] scale-y-92 skew-x-[-22.42deg]">
            <div className="h-[914.021px] opacity-80 relative w-[139.814px]" data-node-id="1:1568">
              <div className="absolute inset-[-10.94%_-71.52%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse13} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[544.698px] items-center justify-center left-[711.23px] mix-blend-screen top-[1078.77px] w-[830.227px]">
          <div className="flex-none rotate-[34.36deg] scale-y-92 skew-x-[-22.47deg]">
            <div className="h-[912.575px] opacity-80 relative w-[80.402px]" data-node-id="1:1569">
              <div className="absolute inset-[-10.96%_-124.38%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse14} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[544.698px] items-center justify-center left-[706.08px] top-[1078.6px] w-[830.227px]">
          <div className="flex-none rotate-[34.36deg] scale-y-92 skew-x-[-22.47deg]">
            <div className="h-[912.575px] opacity-80 relative w-[80.402px]" data-node-id="1:1570">
              <div className="absolute inset-[-10.96%_-124.38%]">
                <img alt="" className="block max-w-none size-full" src={imgEllipse15} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[210.055px] items-center justify-center left-[786.83px] mix-blend-plus-lighter top-[1352.72px] w-[319.804px]">
          <div className="flex-none rotate-[34.36deg] scale-y-92 skew-x-[-22.47deg]">
            <div className="h-[342.106px] opacity-58 relative w-[40.521px]" data-node-id="1:1571">
              <div className="absolute inset-[-29.23%_-246.79%]">
                <img alt="" className="block max-w-none size-full" height="542.106" src={imgEllipse16} width="240.521" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute contents inset-[55.7%_-5.9%_23.54%_-5.76%]" data-node-id="1:1573" data-name="mentor-carousel-replacement">
        <div className="absolute inset-[55.7%_-0.07%_23.54%_0.07%]" data-node-id="1:1574" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
        </div>
        <div className="absolute inset-[57.55%_76.6%_26.94%_-5.76%]" data-node-id="1:1575" data-name="Vector">
          <div className="absolute inset-[-18.71%_-27.62%]">
            <img alt="" className="block max-w-none size-full" src={imgVector6} />
          </div>
        </div>
        <div className="absolute inset-[57.55%_-5.9%_26.94%_76.74%]" data-node-id="1:1576" data-name="Vector">
          <div className="absolute inset-[-18.71%_-27.62%]">
            <img alt="" className="block max-w-none size-full" src={imgVector7} />
          </div>
        </div>
        <div className="absolute inset-[56.7%_10.63%_40.3%_10.76%]" data-node-id="1:1577" data-name="Vector">
          <div className="absolute inset-[-0.67%_0_-0.58%_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector8} />
          </div>
        </div>
        <div className="absolute inset-[72.31%_11.88%_25.54%_12.01%]" data-node-id="1:1578" data-name="Vector">
          <div className="absolute inset-[-0.81%_0_-0.87%_0]">
            <img alt="" className="block max-w-none size-full" src={imgVector9} />
          </div>
        </div>
        <div className="absolute inset-[71.81%_11.04%_24.39%_11.18%]" data-node-id="1:1579" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector10} />
        </div>
        <div className="absolute inset-[60.06%_18.68%_27.69%_18.82%]" data-node-id="1:1580" data-name="Vector">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector11} />
        </div>
        <div className="absolute inset-[58.25%_88.13%_26.49%_0.07%]" data-node-id="1:1581" data-name="Vector">
          <div className="absolute inset-[-19.02%_-68.24%]">
            <img alt="" className="block max-w-none size-full" src={imgVector12} />
          </div>
        </div>
        <div className="absolute inset-[58.25%_-0.07%_26.49%_88.26%]" data-node-id="1:1582" data-name="Vector">
          <div className="absolute inset-[-19.02%_-68.24%]">
            <img alt="" className="block max-w-none size-full" src={imgVector12} />
          </div>
        </div>
        <MentorCarousel className="absolute inset-[58%_0_24%_0]" />
      </div>
      <div className="absolute contents left-[207px] top-[1425px]" data-node-id="1:1632">
        <div className="absolute h-[128px] left-[207px] top-[1425px] w-[224px]" data-node-id="1:1633" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1634" data-name="Sticky Background">
            <div className="absolute h-[128px] left-0 top-0 w-[224px]" data-node-id="1:1635" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1638">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute inset-[66.41%_71.88%_22.66%_20.09%]" data-node-id="1:1639" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute inset-[67.19%_84.72%_23.79%_8.93%]" data-node-id="1:1640" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px]" data-node-id="1:1641">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[475px] top-[1671px]" data-node-id="1:1642">
        <div className="absolute h-[128px] left-[475px] top-[1671px] w-[224px]" data-node-id="1:1643" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1644" data-name="Sticky Background">
            <div className="absolute h-[128px] left-0 top-0 w-[224px]" data-node-id="1:1645" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1648">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute inset-[66.41%_71.88%_22.66%_20.09%]" data-node-id="1:1649" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute inset-[67.19%_84.72%_23.79%_8.93%]" data-node-id="1:1650" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector25} />
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px]" data-node-id="1:1651">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[743px] top-[1901px]" data-node-id="1:1652">
        <div className="absolute h-[128px] left-[743px] top-[1901px] w-[224px]" data-node-id="1:1653" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1654" data-name="Sticky Background">
            <div className="absolute h-[128px] left-0 top-0 w-[224px]" data-node-id="1:1655" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1658">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute inset-[66.41%_71.88%_22.66%_20.09%]" data-node-id="1:1659" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute inset-[67.19%_84.72%_23.79%_8.93%]" data-node-id="1:1660" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px]" data-node-id="1:1661">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[1011px] top-[1743px]" data-node-id="1:1662">
        <div className="absolute h-[128px] left-[1011px] top-[1743px] w-[224px]" data-node-id="1:1663" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1664" data-name="Sticky Background">
            <div className="absolute h-[128px] left-0 top-0 w-[224px]" data-node-id="1:1665" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1668">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute inset-[66.41%_71.88%_22.66%_20.09%]" data-node-id="1:1669" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute inset-[67.19%_84.72%_23.79%_8.93%]" data-node-id="1:1670" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px]" data-node-id="1:1671">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[475px] top-[1425px]" data-node-id="1:1672">
        <div className="absolute h-[207px] left-[475px] top-[1425px] w-[224px]" data-node-id="1:1673" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1674" data-name="Sticky Background">
            <div className="absolute h-[207px] left-0 top-0 w-[224px]" data-node-id="1:1675" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1678">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1679" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1680" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px] whitespace-pre-wrap" data-node-id="1:1681">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[475px] top-[1832px]" data-node-id="1:1682">
        <div className="absolute h-[207px] left-[475px] top-[1832px] w-[224px]" data-node-id="1:1683" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1684" data-name="Sticky Background">
            <div className="absolute h-[207px] left-0 top-0 w-[224px]" data-node-id="1:1685" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract1} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1688">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1689" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1690" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px] whitespace-pre-wrap" data-node-id="1:1691">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[1012px] top-[1907px]" data-node-id="1:1692">
        <div className="absolute h-[207px] left-[1012px] top-[1907px] w-[224px]" data-node-id="1:1693" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1694" data-name="Sticky Background">
            <div className="absolute h-[207px] left-0 top-0 w-[224px]" data-node-id="1:1695" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract2} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1698">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1699" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1700" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector25} />
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[12px] text-white whitespace-pre-wrap" data-node-id="1:1701">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[207px] top-[1579px]" data-node-id="1:1702">
        <div className="absolute h-[207px] left-[207px] top-[1579px] w-[224px]" data-node-id="1:1703" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1704" data-name="Sticky Background">
            <div className="absolute h-[207px] left-0 top-0 w-[224px]" data-node-id="1:1705" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract3} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1708">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1709" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1710" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[12px] text-white whitespace-pre-wrap" data-node-id="1:1711">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[743px] top-[1425px]" data-node-id="1:1712">
        <div className="absolute h-[128px] left-[743px] top-[1425px] w-[224px]" data-node-id="1:1713" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1714" data-name="Sticky Background">
            <div className="absolute h-[128px] left-0 top-0 w-[224px]" data-node-id="1:1715" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract4} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1718">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute inset-[66.41%_71.88%_22.66%_20.09%]" data-node-id="1:1719" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute inset-[67.19%_84.72%_23.79%_8.93%]" data-node-id="1:1720" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[12px] text-white" data-node-id="1:1721">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[1011px] top-[1425px]" data-node-id="1:1722">
        <div className="absolute h-[276px] left-[1011px] top-[1425px] w-[224px]" data-node-id="1:1723" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1724" data-name="Sticky Background">
            <div className="absolute h-[276px] left-0 top-0 w-[224px]" data-node-id="1:1725" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract5} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1728">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1729" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1730" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px] whitespace-pre-wrap" data-node-id="1:1731">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[743px] top-[1586px]" data-node-id="1:1732">
        <div className="absolute h-[276px] left-[743px] top-[1586px] w-[224px]" data-node-id="1:1733" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1734" data-name="Sticky Background">
            <div className="absolute h-[276px] left-0 top-0 w-[224px]" data-node-id="1:1735" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract6} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1738">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1739" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1740" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px] whitespace-pre-wrap" data-node-id="1:1741">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
      <div className="absolute contents left-[207px] top-[1818px]" data-node-id="1:1742">
        <div className="absolute h-[276px] left-[207px] top-[1818px] w-[224px]" data-node-id="1:1743" data-name="sticky-blue">
          <div className="absolute drop-shadow-[0px_0px_1.5px_rgba(0,0,0,0.21),0px_1px_4px_rgba(0,0,0,0.11)] inset-0" data-node-id="1:1744" data-name="Sticky Background">
            <div className="absolute h-[276px] left-0 top-0 w-[224px]" data-node-id="1:1745" data-name="Subtract">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSubtract6} />
            </div>
            <div className="absolute bottom-0 left-0 size-[20px]" data-node-id="1:1748">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle3} />
            </div>
          </div>
          <div className="absolute bottom-[29px] h-[14px] left-[45px] w-[18px]" data-node-id="1:1749" data-name="Vector">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector23} />
          </div>
          <div className="absolute bottom-[30.45px] h-[11.551px] left-[20px] w-[14.217px]" data-node-id="1:1750" data-name="Vector">
            <div className="absolute inset-[-6.49%_-5.28%]">
              <img alt="" className="block max-w-none size-full" src={imgVector24} />
            </div>
          </div>
          <div className="[word-break:break-word] absolute font-['Alibaba_PuHuiTi_3.0:55_Regular_L3'] inset-[20px_16px] leading-[0] not-italic text-[#111216] text-[12px] whitespace-pre-wrap" data-node-id="1:1751">
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal] mb-0">这五大标准也是层层递进的。</p>
            <p className="leading-[normal] mb-0">​</p>
            <p className="leading-[normal] mb-0">好产品要能对接需求、赢得顾客、带来增长、打开市场、改变认知。</p>
            <p className="leading-[normal]">这五大标准也是层层递进的。</p>
          </div>
        </div>
      </div>
    </div>
  );
}