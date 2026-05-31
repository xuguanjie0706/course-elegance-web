/**
 * figma-assets.ts — course-elegance-web 全部 Figma 导出资源（阿里云 OSS 托管）
 *
 * 【这个文件是干什么的】
 * 从 Figma 设计稿通过 MCP 导出的图片/SVG 资源，原先使用 figma.com/api/mcp/asset
 * 临时链接（会过期、无 CORS）。现已统一上传到 OSS Bucket `junzhisjz`，
 * 由本文件集中导出，供全站组件 import 使用。
 *
 * OSS 路径: course-elegance-web/figma/{asset-id}.{svg|png|...}
 * 重新迁移: python3 scripts/migrate-figma-to-oss.py
 *
 * 注意: 不要在此文件外硬编码 Figma/OSS 资源 URL。
 */

export const FIGMA_OSS_BASE =
  'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma' as const

/** asset-id → OSS 完整 URL */
export const FIGMA_ASSET_URLS = {
  /** imgMaskGroup */
  '0359b295-d49d-4f49-bc44-7d218442587a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/0359b295-d49d-4f49-bc44-7d218442587a.svg',
  /** imgChangeColor6 */
  '06b839aa-049e-4c91-9618-ae30f5a78ecf': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/06b839aa-049e-4c91-9618-ae30f5a78ecf.svg',
  /** imgPolygon5 */
  '06e66e09-59de-444d-a269-0d535ae2f8db': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/06e66e09-59de-444d-a269-0d535ae2f8db.svg',
  /** imgEllipse21 */
  '0afb63c9-cae9-4f3f-9fab-dc36bd00b3f5': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/0afb63c9-cae9-4f3f-9fab-dc36bd00b3f5.svg',
  /** imgRectangle73 */
  '0b8cdadf-483a-449e-b8fc-0beeaf709f86': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/0b8cdadf-483a-449e-b8fc-0beeaf709f86.svg',
  /** DEFAULT_ICON */
  '0c1e3f58-e410-421e-b276-620a8a409367': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/0c1e3f58-e410-421e-b276-620a8a409367.svg',
  /** imgEllipse8 */
  '101f87c7-d776-49a4-8491-a921c12a4cd3': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/101f87c7-d776-49a4-8491-a921c12a4cd3.svg',
  /** imgEllipse5 */
  '102926a8-ca3e-42db-845a-276b3c78eca6': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/102926a8-ca3e-42db-845a-276b3c78eca6.svg',
  /** imgBg1 */
  '136c9c59-2cfc-43b5-ae17-f7ec18d58e7d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/136c9c59-2cfc-43b5-ae17-f7ec18d58e7d.png',
  /** imgEllipse11 */
  '14b1d7f4-7b72-48fe-b8db-0bce52ea7028': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/14b1d7f4-7b72-48fe-b8db-0bce52ea7028.svg',
  /** imgChangeColor5 */
  '15338996-f6d0-4ee4-a05f-d3cbe1d5bbbd': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/15338996-f6d0-4ee4-a05f-d3cbe1d5bbbd.png',
  /** imgRectangle71 */
  '158e29fb-d119-4038-bd28-c3106cd47188': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/158e29fb-d119-4038-bd28-c3106cd47188.svg',
  /** imgPolygon21 */
  '16937530-8ff5-45d1-afca-d52d630c05ad': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/16937530-8ff5-45d1-afca-d52d630c05ad.svg',
  /** imgPolygon5 */
  '17d0f8ad-cc51-432c-bec3-573807676032': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/17d0f8ad-cc51-432c-bec3-573807676032.svg',
  /** imgVector25 */
  '1844d397-9a21-4a53-83f7-a467635a94c9': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1844d397-9a21-4a53-83f7-a467635a94c9.svg',
  /** imgClose */
  '1a579e03-3e5e-4dab-89a8-fa500598a994': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1a579e03-3e5e-4dab-89a8-fa500598a994.svg',
  /** imgPolygon23 */
  '1acc71ea-bb6b-4882-8465-f90948c7111e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1acc71ea-bb6b-4882-8465-f90948c7111e.svg',
  /** BASE_IMAGE_SRC, imgGroup2259 */
  '1b6cc167-84da-49d0-8cfd-dd201be220c9': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1b6cc167-84da-49d0-8cfd-dd201be220c9.svg',
  /** imgVector */
  '1c09237b-6509-497e-8a5e-a3f7236d967b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1c09237b-6509-497e-8a5e-a3f7236d967b.svg',
  /** imgVector8 */
  '1d39be78-cbe2-4922-94f8-b9c296bc2193': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1d39be78-cbe2-4922-94f8-b9c296bc2193.svg',
  /** imgPolygon29 */
  '1ec8f5ad-9ddd-4018-a65d-c81bbd7796b1': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1ec8f5ad-9ddd-4018-a65d-c81bbd7796b1.svg',
  /** imgVector5 */
  '1f6ede40-6206-41df-bc6e-afa473656418': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/1f6ede40-6206-41df-bc6e-afa473656418.svg',
  /** imgPanelDecoRose */
  '209de71f-6b7e-4e59-8e82-3590f2da1286': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/209de71f-6b7e-4e59-8e82-3590f2da1286.svg',
  /** imgRectangle70 */
  '21eeb55e-8c05-4565-aefb-0b1508a6b37b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/21eeb55e-8c05-4565-aefb-0b1508a6b37b.jpg',
  /** imgLine6 */
  '227b20ab-480a-4c99-b16e-1e8016c06630': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/227b20ab-480a-4c99-b16e-1e8016c06630.svg',
  /** imgRectangle74 */
  '243c156b-bb06-415b-9484-c07e0a280f73': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/243c156b-bb06-415b-9484-c07e0a280f73.svg',
  /** imgVector7 */
  '25102bda-e39e-4850-b13d-91567556170a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/25102bda-e39e-4850-b13d-91567556170a.svg',
  /** imgFengYi */
  '275448fd-0e78-4fbd-8e10-14c6e4a80c41': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/275448fd-0e78-4fbd-8e10-14c6e4a80c41.png',
  /** imgFindIconHover */
  '2767f9b6-4d9e-4bcd-becb-a6c0b832d30b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/2767f9b6-4d9e-4bcd-becb-a6c0b832d30b.svg',
  /** imgSubtract */
  '284ec805-acbd-4bc9-854e-f4e3e02c8e10': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/284ec805-acbd-4bc9-854e-f4e3e02c8e10.svg',
  /** imgSubtract1 */
  '28e14736-30f3-42b5-9b4f-079d4ea211ed': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/28e14736-30f3-42b5-9b4f-079d4ea211ed.svg',
  /** imgEllipse21 */
  '292be76b-ab05-4a98-a528-03a6348e8e0b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/292be76b-ab05-4a98-a528-03a6348e8e0b.svg',
  /** imgEllipse6 */
  '29f3b15a-a7de-4bc6-8f7c-9dbade91e6dc': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/29f3b15a-a7de-4bc6-8f7c-9dbade91e6dc.svg',
  /** imgEllipse9 */
  '2aa5fe99-9004-40e8-ae5c-44763820dcb7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/2aa5fe99-9004-40e8-ae5c-44763820dcb7.svg',
  /** imgMoutai */
  '2b02d30f-7551-4e35-8354-5ea38680dffd': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/2b02d30f-7551-4e35-8354-5ea38680dffd.png',
  /** imgRectangle72 */
  '2c89df72-194c-4d0e-a621-ca859fb4115b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/2c89df72-194c-4d0e-a621-ca859fb4115b.jpg',
  /** imgCertPractical */
  '2d36311a-4dce-4acb-8b67-917e424b32a7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/2d36311a-4dce-4acb-8b67-917e424b32a7.png',
  /** imgEllipse16 */
  '2d742528-0b52-4def-9d78-eab5ce59319d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/2d742528-0b52-4def-9d78-eab5ce59319d.png',
  /** imgByd */
  '305ae268-1ff6-4718-acee-acff1ad887b9': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/305ae268-1ff6-4718-acee-acff1ad887b9.png',
  /** imgEllipse7 */
  '32502c47-83ec-4847-b0ad-3b355437b381': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/32502c47-83ec-4847-b0ad-3b355437b381.svg',
  /** imgRectangle55 */
  '34141124-3ea5-44f4-9510-ca96827e1455': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/34141124-3ea5-44f4-9510-ca96827e1455.jpg',
  /** imgVector2 */
  '342f48d3-efda-4bf3-bd11-001854bd112f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/342f48d3-efda-4bf3-bd11-001854bd112f.svg',
  /** imgVector */
  '3490b0ba-bfe6-41b7-9d4d-021dce22515e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3490b0ba-bfe6-41b7-9d4d-021dce22515e.svg',
  /** imgVector3 */
  '35cd0140-214b-44cb-80bc-7235427a2a72': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/35cd0140-214b-44cb-80bc-7235427a2a72.svg',
  /** CHAT_IMG_FOOTER_WAVE */
  '3622e959-8cf2-44e6-86d8-2c0c650d3bf2': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3622e959-8cf2-44e6-86d8-2c0c650d3bf2.jpg',
  /** imgVector2 */
  '36866b94-c0ef-4121-9abf-a499f86d3e55': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/36866b94-c0ef-4121-9abf-a499f86d3e55.svg',
  /** imgEllipse29 */
  '36eac67f-ff83-4b43-96ec-2f1cddbc0231': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/36eac67f-ff83-4b43-96ec-2f1cddbc0231.svg',
  /** imgPolygon27 */
  '3855b2eb-0072-4089-b688-f462d8ddbe68': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3855b2eb-0072-4089-b688-f462d8ddbe68.svg',
  /** imgPolygon22 */
  '39d36b8a-30ca-44a4-9946-e8c7b0a40ace': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/39d36b8a-30ca-44a4-9946-e8c7b0a40ace.svg',
  /** imgVector7 */
  '3a72a0db-8cb1-4f7b-8159-b1882670e742': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3a72a0db-8cb1-4f7b-8159-b1882670e742.svg',
  /** imgEllipse6 */
  '3b568c25-2623-4cf2-8c6d-93a9a64bd337': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3b568c25-2623-4cf2-8c6d-93a9a64bd337.svg',
  /** imgVector4 */
  '3c22f134-7722-48e8-b7c4-3b967516018f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3c22f134-7722-48e8-b7c4-3b967516018f.svg',
  /** imgGroup, imgZoom */
  '3c26564e-246b-401e-b892-b335144395fa': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3c26564e-246b-401e-b892-b335144395fa.svg',
  /** imgRectangle69 */
  '3ec5868a-dc72-4703-a421-816a62b40f55': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3ec5868a-dc72-4703-a421-816a62b40f55.jpg',
  /** imgPolygon13 */
  '3f413c42-f2f0-450d-9303-ba48ce28fd85': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/3f413c42-f2f0-450d-9303-ba48ce28fd85.svg',
  /** imgVideoThumb */
  '40609071-034c-41fd-924d-bf1f540a463a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/40609071-034c-41fd-924d-bf1f540a463a.jpg',
  /** imgFrame2347 */
  '41c94bd9-9493-42b4-8f4d-ae8115095686': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/41c94bd9-9493-42b4-8f4d-ae8115095686.jpg',
  /** imgRectangle65 */
  '43a800ee-ce0a-406f-86e7-ca07ad50ee68': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/43a800ee-ce0a-406f-86e7-ca07ad50ee68.jpg',
  /** imgLogo */
  '43d9fdc7-8e55-4692-abf2-a67cf644b08e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/43d9fdc7-8e55-4692-abf2-a67cf644b08e.png',
  /** imgEllipse12 */
  '443e6b0c-74db-4c4b-9d80-5fe95cbd5c61': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/443e6b0c-74db-4c4b-9d80-5fe95cbd5c61.svg',
  /** img202605260524141, imgFooterLogo */
  '44c5e16b-41d6-4b7a-8b1a-6914f75d8a97': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/44c5e16b-41d6-4b7a-8b1a-6914f75d8a97.png',
  /** imgVector1 */
  '454bcfc2-8ca2-4fe1-984a-0c0327325084': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/454bcfc2-8ca2-4fe1-984a-0c0327325084.svg',
  /** imgChangeColor */
  '45977bba-a9a1-4b7f-a1e1-86ac3619a2c4': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/45977bba-a9a1-4b7f-a1e1-86ac3619a2c4.svg',
  /** imgGroup15 */
  '48b268f5-16e7-4df1-9b50-0c79f5dd753f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/48b268f5-16e7-4df1-9b50-0c79f5dd753f.svg',
  /** imgRectangle78 */
  '49da916d-79f5-466f-8264-8826d843398d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/49da916d-79f5-466f-8264-8826d843398d.jpg',
  /** imgEllipse14 */
  '4cb927ee-4ed9-4fe5-ab30-8b78022502ed': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/4cb927ee-4ed9-4fe5-ab30-8b78022502ed.svg',
  /** imgLine7 */
  '4d8bee13-9228-49e7-9cb8-2bef92f8a90b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/4d8bee13-9228-49e7-9cb8-2bef92f8a90b.svg',
  /** imgEllipse10 */
  '4e358cdd-f3f5-4b2f-9891-68b7f6072011': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/4e358cdd-f3f5-4b2f-9891-68b7f6072011.svg',
  /** imgPolygon19 */
  '507b5db8-e9b5-4b3a-a9e5-0e8a81fafe21': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/507b5db8-e9b5-4b3a-a9e5-0e8a81fafe21.svg',
  /** imgVector4 */
  '517dd67a-e0bd-471f-b6d4-9da291768818': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/517dd67a-e0bd-471f-b6d4-9da291768818.svg',
  /** imgEllipse13 */
  '52540fae-64aa-42a8-b7f2-d82a1afce7bb': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/52540fae-64aa-42a8-b7f2-d82a1afce7bb.svg',
  /** imgEllipse23 */
  '52a0fa23-a5fa-4a3e-ba3c-591394835f19': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/52a0fa23-a5fa-4a3e-ba3c-591394835f19.svg',
  /** imgImage141 */
  '534ce254-7a87-4011-ae58-28029b670d62': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/534ce254-7a87-4011-ae58-28029b670d62.png',
  /** imgShare */
  '535239be-c2b1-4e98-a964-3dea8dc08b37': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/535239be-c2b1-4e98-a964-3dea8dc08b37.svg',
  /** imgSubtract2 */
  '54d243bb-6e1d-4632-a80a-5a06b2cf6a43': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/54d243bb-6e1d-4632-a80a-5a06b2cf6a43.svg',
  /** imgEllipse8 */
  '551a00c1-39b2-4ac7-b231-7c751cefcda3': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/551a00c1-39b2-4ac7-b231-7c751cefcda3.svg',
  /** imgRectangle68 */
  '5732af1d-980c-4d29-a882-4a874101921a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/5732af1d-980c-4d29-a882-4a874101921a.svg',
  /** imgVector2 */
  '58b24577-42b6-42fe-ab26-8a76cbdb2396': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/58b24577-42b6-42fe-ab26-8a76cbdb2396.svg',
  /** imgLine7 */
  '591c2ba2-a23c-415a-9214-577cc0ef786d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/591c2ba2-a23c-415a-9214-577cc0ef786d.svg',
  /** imgVector2 */
  '596aaba9-b01b-4843-8c01-676a8b172270': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/596aaba9-b01b-4843-8c01-676a8b172270.svg',
  /** imgChangeColor7 */
  '59a3ab6a-9109-4c8a-aa41-986d01c011a4': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/59a3ab6a-9109-4c8a-aa41-986d01c011a4.png',
  /** imgGroup2259 */
  '5bb5f5fb-a3fe-400c-9237-c0bc96e4495d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/5bb5f5fb-a3fe-400c-9237-c0bc96e4495d.svg',
  /** imgMask */
  '5d786d00-87c5-4104-8913-c5acfac79bb0': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/5d786d00-87c5-4104-8913-c5acfac79bb0.svg',
  /** imgGroup88 */
  '5f89e676-944c-4567-ac8e-a5021685ffec': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/5f89e676-944c-4567-ac8e-a5021685ffec.svg',
  /** imgFrame2344 */
  '637e6b27-2ae5-41df-9919-a600b3a4aa72': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/637e6b27-2ae5-41df-9919-a600b3a4aa72.jpg',
  /** imgCertCompletion */
  '642cdb1f-fa80-47e4-b711-a2d5d3f3139b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/642cdb1f-fa80-47e4-b711-a2d5d3f3139b.png',
  /** imgEllipse21 */
  '6497f0f3-6d4d-4846-befc-21a1727ce122': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6497f0f3-6d4d-4846-befc-21a1727ce122.svg',
  /** imgVector6 */
  '664d7d91-baca-4650-a2e2-b830ab476f39': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/664d7d91-baca-4650-a2e2-b830ab476f39.svg',
  /** imgLiSiYi */
  '66d92e3e-5f21-4cdd-b3bc-58f725a6b38b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/66d92e3e-5f21-4cdd-b3bc-58f725a6b38b.png',
  /** imgEllipse8 */
  '6a1498e9-f747-40bc-96b6-11cb613a3ad3': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6a1498e9-f747-40bc-96b6-11cb613a3ad3.svg',
  /** imgSubtract3 */
  '6b959707-e03d-42c3-bbe5-91cef3122f8f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6b959707-e03d-42c3-bbe5-91cef3122f8f.svg',
  /** imgRectangle68 */
  '6c19ab87-3e5d-4394-a754-9227720f3486': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6c19ab87-3e5d-4394-a754-9227720f3486.jpg',
  /** imgGroup */
  '6c4ad8ce-2e5c-4cae-b6c6-75ce16fab5c3': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6c4ad8ce-2e5c-4cae-b6c6-75ce16fab5c3.svg',
  /** imgRectangle28 */
  '6cde60df-b7c9-4492-ad20-0c60dc4f5518': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6cde60df-b7c9-4492-ad20-0c60dc4f5518.png',
  /** imgVector4 */
  '6dd3baa3-026e-42d8-a94f-5c2791784816': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6dd3baa3-026e-42d8-a94f-5c2791784816.svg',
  /** imgGroup2326 */
  '6fa242cf-8c7e-4d79-bc2a-db1ffc042109': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/6fa242cf-8c7e-4d79-bc2a-db1ffc042109.svg',
  /** imgRectangle73 */
  '70142580-b88a-4cfe-8578-0dabe1f32260': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/70142580-b88a-4cfe-8578-0dabe1f32260.svg',
  /** imgEllipse13 */
  '71460c5a-ac24-4a23-aee1-05ff3c6b15d6': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/71460c5a-ac24-4a23-aee1-05ff3c6b15d6.svg',
  /** imgPolygon25 */
  '716080d7-d501-428c-bebf-a209a77d978e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/716080d7-d501-428c-bebf-a209a77d978e.svg',
  /** imgUserAvatar */
  '71fae35b-0423-4614-bce6-e04d695b89d8': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/71fae35b-0423-4614-bce6-e04d695b89d8.jpg',
  /** imgPolygon7 */
  '75bc15fc-a154-4637-9fba-e86d38ddcfb7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/75bc15fc-a154-4637-9fba-e86d38ddcfb7.svg',
  /** imgEllipse22 */
  '78279ca5-2f3a-4f0e-99c6-9b34054ed94a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/78279ca5-2f3a-4f0e-99c6-9b34054ed94a.svg',
  /** imgLayer11 */
  '78b2cbf2-497e-42e9-bab0-f92e42f184fd': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/78b2cbf2-497e-42e9-bab0-f92e42f184fd.png',
  /** imgRectangle77 */
  '7a27b065-8fca-477f-8b22-c4f3a2cf7597': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7a27b065-8fca-477f-8b22-c4f3a2cf7597.jpg',
  /** imgRectangle30 */
  '7bceae56-80f9-45d4-b751-45a71446aed7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7bceae56-80f9-45d4-b751-45a71446aed7.png',
  /** imgPolygon19 */
  '7cf4ed43-df23-43ec-801e-ec8cbe77c65f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7cf4ed43-df23-43ec-801e-ec8cbe77c65f.svg',
  /** imgEllipse9 */
  '7d65979c-55f8-44df-9b11-e347f6c70661': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7d65979c-55f8-44df-9b11-e347f6c70661.svg',
  /** imgDownload */
  '7ebbc20a-3a0e-4a4f-bf15-b28b0d2a8898': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7ebbc20a-3a0e-4a4f-bf15-b28b0d2a8898.svg',
  /** CHAT_IMG_TOP_WAVE */
  '7ecec3f3-7f18-4265-a2b4-bb9f7abca8b6': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7ecec3f3-7f18-4265-a2b4-bb9f7abca8b6.jpg',
  /** imgVector4 */
  '7ff88d32-e82e-40d3-98d3-8f370f6ae99a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/7ff88d32-e82e-40d3-98d3-8f370f6ae99a.svg',
  /** imgVector5 */
  '80640101-2566-498b-a3a6-145d2fe488ad': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/80640101-2566-498b-a3a6-145d2fe488ad.svg',
  /** imgVector2 */
  '808badba-3dcf-469e-8805-04724c422932': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/808badba-3dcf-469e-8805-04724c422932.svg',
  /** imgEllipse10 */
  '80d81a7b-03a6-41c7-8b44-3ea9cd49c9d8': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/80d81a7b-03a6-41c7-8b44-3ea9cd49c9d8.svg',
  /** imgVector9 */
  '8115e399-11ab-4013-a968-4bcbe871d901': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/8115e399-11ab-4013-a968-4bcbe871d901.svg',
  /** imgEllipse23 */
  '81e472a8-f6e6-49d5-8767-82d8286bfd36': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/81e472a8-f6e6-49d5-8767-82d8286bfd36.svg',
  /** imgPolygon20 */
  '8252a530-19b2-4975-b366-7a9a761eca05': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/8252a530-19b2-4975-b366-7a9a761eca05.svg',
  /** imgVector6 */
  '83c839c8-2fed-466e-992b-5a4605012d7b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/83c839c8-2fed-466e-992b-5a4605012d7b.svg',
  /** imgGroup2328 */
  '85198bfb-21d0-4e41-a9eb-2a5deb625210': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/85198bfb-21d0-4e41-a9eb-2a5deb625210.svg',
  /** imgEllipse9 */
  '86e1469e-756a-4d79-ad74-3f8c97a48781': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/86e1469e-756a-4d79-ad74-3f8c97a48781.png',
  /** imgGroup16 */
  '86f6ad48-3c7f-4306-9631-59c19c2e31f5': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/86f6ad48-3c7f-4306-9631-59c19c2e31f5.svg',
  /** imgChevronActive */
  '879ea4f3-98f7-4e63-842e-d652cec7da14': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/879ea4f3-98f7-4e63-842e-d652cec7da14.svg',
  /** imgPolygon5 */
  '8864497a-cda2-4721-936e-fde6b60a53da': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/8864497a-cda2-4721-936e-fde6b60a53da.svg',
  /** imgVector4 */
  '88cf2f62-dee7-4bf3-9c86-673960c26938': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/88cf2f62-dee7-4bf3-9c86-673960c26938.svg',
  /** imgPlay */
  '8c60003c-7082-4937-8037-6ef06cef63c0': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/8c60003c-7082-4937-8037-6ef06cef63c0.svg',
  /** imgVector1 */
  '8dd11784-b339-4c24-a3af-467d6f5db146': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/8dd11784-b339-4c24-a3af-467d6f5db146.svg',
  /** imgRectangle72 */
  '9030088b-6921-44b1-9a8f-221091df1925': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/9030088b-6921-44b1-9a8f-221091df1925.svg',
  /** imgPolygon24 */
  '914e7c43-1c9b-4b8f-a6bf-cafe9e44f949': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/914e7c43-1c9b-4b8f-a6bf-cafe9e44f949.svg',
  /** imgVector2 */
  '916f7acd-9593-4812-af12-fa2667bacbea': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/916f7acd-9593-4812-af12-fa2667bacbea.svg',
  /** imgFrame2346 */
  '93f06760-5c2f-43ef-bb62-e86f67803e9b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/93f06760-5c2f-43ef-bb62-e86f67803e9b.jpg',
  /** imgPolygon20 */
  '972c856e-6e78-44b2-ad77-cb9ea142b868': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/972c856e-6e78-44b2-ad77-cb9ea142b868.svg',
  /** imgEllipse15 */
  '98f4eb73-e0ec-438e-87cf-6308712902f0': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/98f4eb73-e0ec-438e-87cf-6308712902f0.svg',
  /** imgGroup15 */
  '9949021d-afd6-4d7c-aab7-cd8dd40fc8aa': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/9949021d-afd6-4d7c-aab7-cd8dd40fc8aa.svg',
  /** imgLine5 */
  '9bc7fa31-4ba6-499c-857b-190b6a457200': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/9bc7fa31-4ba6-499c-857b-190b6a457200.svg',
  /** imgPolygon12 */
  '9d089184-6a84-490d-b0c5-8177f32f6197': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/9d089184-6a84-490d-b0c5-8177f32f6197.svg',
  /** imgVector3 */
  '9d957ef2-980b-48cc-8beb-c3269ba67b98': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/9d957ef2-980b-48cc-8beb-c3269ba67b98.svg',
  /** imgClose */
  '9efc86b7-bd67-4599-9643-789309333d49': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/9efc86b7-bd67-4599-9643-789309333d49.svg',
  /** imgPolygon21 */
  'a09d0909-a77e-4cbd-a250-cbaea7abe84b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a09d0909-a77e-4cbd-a250-cbaea7abe84b.svg',
  /** imgVector3 */
  'a0d528cb-eca0-4ea5-9c03-322c05354031': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a0d528cb-eca0-4ea5-9c03-322c05354031.svg',
  /** imgClose */
  'a115e69e-f717-48db-bad3-644a2de212ae': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a115e69e-f717-48db-bad3-644a2de212ae.svg',
  /** imgPolygon5 */
  'a1a3d8f9-af5c-4bce-99b1-63b56e744193': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a1a3d8f9-af5c-4bce-99b1-63b56e744193.svg',
  /** imgPolygon5 */
  'a1c9aff4-7e5e-401b-b62d-cf1bbb636247': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a1c9aff4-7e5e-401b-b62d-cf1bbb636247.svg',
  /** imgEllipse6 */
  'a2d0583d-e020-46ae-a82b-1f78e3cba5f4': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a2d0583d-e020-46ae-a82b-1f78e3cba5f4.svg',
  /** imgLine5 */
  'a457ffd0-de0a-4c7f-ae7e-e23eb1d97978': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a457ffd0-de0a-4c7f-ae7e-e23eb1d97978.svg',
  /** imgSubtract6 */
  'a4c6da10-7da8-46e4-85ab-7bb81f8cec05': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a4c6da10-7da8-46e4-85ab-7bb81f8cec05.svg',
  /** imgPolygon6 */
  'a63554c3-8372-4a06-802f-8c1af3edc6a3': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a63554c3-8372-4a06-802f-8c1af3edc6a3.svg',
  /** imgEllipse5 */
  'a656ac7b-db36-4e7f-8c0b-756cf614764f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a656ac7b-db36-4e7f-8c0b-756cf614764f.svg',
  /** imgRectangle71 */
  'a8c2e8db-4e32-47d6-bf10-ecbc1a439196': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/a8c2e8db-4e32-47d6-bf10-ecbc1a439196.svg',
  /** imgPanelDecoBrown */
  'aa07ff24-0796-493a-9648-b6d769d92b41': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/aa07ff24-0796-493a-9648-b6d769d92b41.svg',
  /** imgPolygon26 */
  'ac915ea3-7df0-40af-b573-444a9505f3e7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ac915ea3-7df0-40af-b573-444a9505f3e7.svg',
  /** imgEllipse5 */
  'adb05045-1f62-4dd6-9126-54e98663c98e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/adb05045-1f62-4dd6-9126-54e98663c98e.svg',
  /** imgArrowNext */
  'adf28159-0a9c-4cfb-b6b1-5c581cc8e345': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/adf28159-0a9c-4cfb-b6b1-5c581cc8e345.svg',
  /** imgMentorCardArrowRight */
  'ae72ebd6-7c6a-4ab8-bdd6-d35906a57344': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ae72ebd6-7c6a-4ab8-bdd6-d35906a57344.svg',
  /** imgClose */
  'ae82104b-6cec-4ba9-b341-73d4d30c2a84': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ae82104b-6cec-4ba9-b341-73d4d30c2a84.svg',
  /** imgInfo */
  'af7b44f6-cf1a-40fd-b979-0ed4e4104668': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/af7b44f6-cf1a-40fd-b979-0ed4e4104668.svg',
  /** imgSubtract4 */
  'b0b4e4c0-0bf9-4abd-bbbd-8636fb9ed65b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b0b4e4c0-0bf9-4abd-bbbd-8636fb9ed65b.svg',
  /** imgAiAvatar */
  'b0e7047a-859e-428d-bc68-bb66ed14253e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b0e7047a-859e-428d-bc68-bb66ed14253e.png',
  /** imgPolygon4 */
  'b16aa013-23b0-4078-9c15-744a5c9d6423': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b16aa013-23b0-4078-9c15-744a5c9d6423.svg',
  /** imgWangQuan */
  'b18bcb6a-79ca-4b74-a5f8-36ebe16d9d6d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b18bcb6a-79ca-4b74-a5f8-36ebe16d9d6d.png',
  /** imgCertFeatured */
  'b25b0e19-8c15-465f-8290-f5bc804c920b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b25b0e19-8c15-465f-8290-f5bc804c920b.png',
  /** imgPolygon6 */
  'b2f240ef-3632-4ce5-a95a-2ee6b8b29c9c': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b2f240ef-3632-4ce5-a95a-2ee6b8b29c9c.svg',
  /** imgEllipse9 */
  'b58fce63-0f3c-461e-a925-2274b3b12000': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b58fce63-0f3c-461e-a925-2274b3b12000.png',
  /** imgEllipse21 */
  'b63f7cff-953f-49f6-ae3d-6d1f97b171cf': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b63f7cff-953f-49f6-ae3d-6d1f97b171cf.svg',
  /** imgGroup18 */
  'b6d8a46e-4421-4395-b413-07dc564a7691': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b6d8a46e-4421-4395-b413-07dc564a7691.svg',
  /** imgChevron */
  'b7a4e9d0-df1a-4fd0-ba67-750772eca132': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b7a4e9d0-df1a-4fd0-ba67-750772eca132.svg',
  /** imgLaopu */
  'b7ae8be9-11a8-4580-a596-79b06ab8e5fa': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b7ae8be9-11a8-4580-a596-79b06ab8e5fa.png',
  /** imgEllipse31 */
  'b81c0dee-f5bf-498c-9a49-8f665dece29f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b81c0dee-f5bf-498c-9a49-8f665dece29f.svg',
  /** imgPanelDecoGold */
  'b96663c2-bd5e-4c68-8e14-b482a6f8b1a4': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/b96663c2-bd5e-4c68-8e14-b482a6f8b1a4.svg',
  /** img1765582651 */
  'bba60469-cdc3-4c2d-9f43-0d8cb9a5915f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bba60469-cdc3-4c2d-9f43-0d8cb9a5915f.jpg',
  /** imgEllipse29 */
  'bbc2b599-4f6c-4903-9766-3df52d53639b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bbc2b599-4f6c-4903-9766-3df52d53639b.svg',
  /** imgChangeColor4 */
  'bc1f70cf-ed64-4bfe-b6d1-fd85ac6319ed': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bc1f70cf-ed64-4bfe-b6d1-fd85ac6319ed.svg',
  /** imgEllipse10 */
  'bdcce43f-5f9c-4636-825d-3834a04565a7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bdcce43f-5f9c-4636-825d-3834a04565a7.svg',
  /** imgGroup15 */
  'bdd56929-762e-4d5d-87f6-d6d920737887': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bdd56929-762e-4d5d-87f6-d6d920737887.svg',
  /** imgHonorsGlow */
  'bdf676f7-68f2-487f-80b3-9ab42d5de027': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bdf676f7-68f2-487f-80b3-9ab42d5de027.png',
  /** imgChangeColor1 */
  'bec90687-d97e-4674-af1c-0dc0aeeaaa3b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/bec90687-d97e-4674-af1c-0dc0aeeaaa3b.png',
  /** imgEllipse28 */
  'c02ed49c-8135-48ff-8056-da00f30ae27a': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c02ed49c-8135-48ff-8056-da00f30ae27a.svg',
  /** imgEllipse12 */
  'c0e50a75-086d-4a5a-901e-2f1f32a62b14': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c0e50a75-086d-4a5a-901e-2f1f32a62b14.png',
  /** imgPolygon24 */
  'c1491d61-21fb-4ce1-9ec5-37b32c5e1c69': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c1491d61-21fb-4ce1-9ec5-37b32c5e1c69.svg',
  /** imgPolygon28 */
  'c54183f0-bb6d-4d9d-8956-0eb4f320e255': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c54183f0-bb6d-4d9d-8956-0eb4f320e255.svg',
  /** CHAT_IMG_LOGO, imgLogo */
  'c610eb94-9a7e-4952-894e-0a9c864b1cfe': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c610eb94-9a7e-4952-894e-0a9c864b1cfe.png',
  /** imgSend */
  'c762ddbb-640c-446e-b621-294fb5039bcf': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c762ddbb-640c-446e-b621-294fb5039bcf.svg',
  /** imgLaopuMask */
  'c766cfa7-a1fd-4fe0-88c6-f8e51791c93c': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c766cfa7-a1fd-4fe0-88c6-f8e51791c93c.svg',
  /** imgMentorCardArrowLeft */
  'c8087ad3-e4d4-43b9-ab6a-fc721eeca992': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c8087ad3-e4d4-43b9-ab6a-fc721eeca992.svg',
  /** imgVector3 */
  'c86afa68-0e9e-425b-8b36-99e685c7f902': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/c86afa68-0e9e-425b-8b36-99e685c7f902.svg',
  /** imgVector3 */
  'cdd8788b-62ed-4e59-82e3-bd737877887d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/cdd8788b-62ed-4e59-82e3-bd737877887d.svg',
  /** imgRectangle45 */
  'cdf3d372-b36f-4441-b4b3-d0d9db66ce74': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/cdf3d372-b36f-4441-b4b3-d0d9db66ce74.jpg',
  /** imgPolygon22 */
  'ced911c9-219b-4277-bc7f-475b74e3deb8': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ced911c9-219b-4277-bc7f-475b74e3deb8.svg',
  /** imgVector24 */
  'cf4e328a-97e2-4bf5-bc4d-9f7d0477d271': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/cf4e328a-97e2-4bf5-bc4d-9f7d0477d271.svg',
  /** imgPolygon3 */
  'cf7da34e-75f5-46a8-b214-24e33c30910f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/cf7da34e-75f5-46a8-b214-24e33c30910f.svg',
  /** imgToken */
  'cf85bbec-7fad-404f-bb97-58e1520eecd3': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/cf85bbec-7fad-404f-bb97-58e1520eecd3.svg',
  /** imgPolygon4 */
  'cfaeb823-e0ef-4202-afe5-f79e8083b84b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/cfaeb823-e0ef-4202-afe5-f79e8083b84b.svg',
  /** imgLine6 */
  'd001278a-222b-4d6d-b39f-81dc26c22844': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d001278a-222b-4d6d-b39f-81dc26c22844.svg',
  /** imgRectangle72 */
  'd02de1b9-5bea-45ad-90ca-4b332c3fe338': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d02de1b9-5bea-45ad-90ca-4b332c3fe338.svg',
  /** imgPolygon23 */
  'd0335f4c-df72-4ed0-a712-958fc7e124eb': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d0335f4c-df72-4ed0-a712-958fc7e124eb.svg',
  /** imgGroup2326 */
  'd04771c4-6334-4a47-896c-b081f2ee803d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d04771c4-6334-4a47-896c-b081f2ee803d.svg',
  /** imgEllipse22 */
  'd04cf3a7-75b0-4509-bac3-3700a1b506f7': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d04cf3a7-75b0-4509-bac3-3700a1b506f7.svg',
  /** imgRectangle66 */
  'd0915130-31b7-4b6d-a197-1026f7acbee2': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d0915130-31b7-4b6d-a197-1026f7acbee2.jpg',
  /** imgEllipse28 */
  'd156663b-9555-4428-9623-60a6981285f1': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d156663b-9555-4428-9623-60a6981285f1.svg',
  /** imgChangeColor9 */
  'd2240703-4e41-422e-986c-227f7cbc3149': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d2240703-4e41-422e-986c-227f7cbc3149.png',
  /** imgClose */
  'd30a44e4-d7f0-4e04-976d-21a10f3b9e8f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d30a44e4-d7f0-4e04-976d-21a10f3b9e8f.svg',
  /** imgVector4 */
  'd326ed44-8ef4-4013-872c-e09e800f7f84': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d326ed44-8ef4-4013-872c-e09e800f7f84.svg',
  /** imgEllipse11 */
  'd36fe6c1-79a9-4932-b299-a41eebc62cc2': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d36fe6c1-79a9-4932-b299-a41eebc62cc2.svg',
  /** imgEllipse20 */
  'd4211dc4-4fc2-4dad-8b92-7775961e4db5': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d4211dc4-4fc2-4dad-8b92-7775961e4db5.svg',
  /** imgEllipse10 */
  'd51107c5-81f5-4073-b945-ac6e1bbd4f61': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d51107c5-81f5-4073-b945-ac6e1bbd4f61.svg',
  /** imgChangeColor8 */
  'd59487f1-4985-4cbc-b029-22fea5684293': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d59487f1-4985-4cbc-b029-22fea5684293.svg',
  /** imgVector */
  'd66942ea-9376-446e-961e-988db2d598f4': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d66942ea-9376-446e-961e-988db2d598f4.svg',
  /** imgVector23 */
  'd71bdc94-d905-4e90-a8d6-7141da5a8e4e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d71bdc94-d905-4e90-a8d6-7141da5a8e4e.svg',
  /** imgRectangle29 */
  'd74692a2-9dec-4231-8475-fec4e1bf2890': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d74692a2-9dec-4231-8475-fec4e1bf2890.png',
  /** imgPolygon25 */
  'd925c4e8-6414-4a25-ba5f-b3c80a7ec132': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/d925c4e8-6414-4a25-ba5f-b3c80a7ec132.svg',
  /** imgRectangle32 */
  'dafe2c9b-821b-4f97-8057-3b97af4f5d4f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/dafe2c9b-821b-4f97-8057-3b97af4f5d4f.png',
  /** imgVector11 */
  'dc34b6f8-5141-4e15-9464-a20c4ea04e77': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/dc34b6f8-5141-4e15-9464-a20c4ea04e77.svg',
  /** img1765582651, imgFooterWave */
  'debcd19c-aa99-41b1-a730-470dcf8bea3f': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/debcd19c-aa99-41b1-a730-470dcf8bea3f.jpg',
  /** imgPolygon12 */
  'deffc415-e326-4152-ab74-54f6911fa745': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/deffc415-e326-4152-ab74-54f6911fa745.svg',
  /** imgSubtract5 */
  'df2af461-14e1-4805-89fc-f7fa1b0029e9': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/df2af461-14e1-4805-89fc-f7fa1b0029e9.svg',
  /** imgFindIconDefault */
  'e218a2d9-f5b8-4d1d-8d52-75d12a752984': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/e218a2d9-f5b8-4d1d-8d52-75d12a752984.svg',
  /** imgEllipse30 */
  'e26d5f8e-6579-431b-8bae-ca48c68e3c5e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/e26d5f8e-6579-431b-8bae-ca48c68e3c5e.svg',
  /** imgAvatar */
  'e95ce99c-300a-43ca-afa3-f9a44e38ac4e': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/e95ce99c-300a-43ca-afa3-f9a44e38ac4e.jpg',
  /** imgRectangle44 */
  'eb08056d-6fbb-4e71-a092-b690d0e26107': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/eb08056d-6fbb-4e71-a092-b690d0e26107.jpg',
  /** imgDownload, imgMdiDownload */
  'ecf1a695-6c84-4441-bd32-5c58bb03ce4b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ecf1a695-6c84-4441-bd32-5c58bb03ce4b.svg',
  /** imgGroup17 */
  'ef4b427a-a694-4bd1-bd81-b1f6c98dfd81': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ef4b427a-a694-4bd1-bd81-b1f6c98dfd81.svg',
  /** imgVector8 */
  'ef8e0c7f-c7c2-4268-80b5-67d309610bc0': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/ef8e0c7f-c7c2-4268-80b5-67d309610bc0.svg',
  /** imgVector10 */
  'f00239cc-1db4-428c-8e2a-30365c10e3c1': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f00239cc-1db4-428c-8e2a-30365c10e3c1.svg',
  /** imgLine8 */
  'f1c1d922-2d4d-4dff-9feb-b8c5c3bfccdd': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f1c1d922-2d4d-4dff-9feb-b8c5c3bfccdd.svg',
  /** imgRectangle3 */
  'f334f297-6df7-453f-aec4-2ee34d382a3d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f334f297-6df7-453f-aec4-2ee34d382a3d.svg',
  /** imgChangeColor2 */
  'f38fa8e3-3c6a-400e-9144-469aa3ca04ef': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f38fa8e3-3c6a-400e-9144-469aa3ca04ef.svg',
  /** imgVector1 */
  'f5203707-2a06-4fc3-9045-291d48a30c7d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f5203707-2a06-4fc3-9045-291d48a30c7d.svg',
  /** imgPolygon1 */
  'f5674d15-082b-4065-b2cd-ef72d8d5a56b': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f5674d15-082b-4065-b2cd-ef72d8d5a56b.svg',
  /** img202605260524141 */
  'f6b7884a-7fa4-4894-b72c-a519155346aa': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f6b7884a-7fa4-4894-b72c-a519155346aa.png',
  /** imgEllipse20 */
  'f6e2cf06-ebe8-4246-8a1d-eb450e7465ae': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f6e2cf06-ebe8-4246-8a1d-eb450e7465ae.svg',
  /** imgRectangle55 */
  'f70d2c47-70e7-4364-956f-69d4c10a6766': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f70d2c47-70e7-4364-956f-69d4c10a6766.jpg',
  /** imgChangeColor3 */
  'f9954b12-d523-4a1d-bc24-dda1c47dccb0': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/f9954b12-d523-4a1d-bc24-dda1c47dccb0.png',
  /** imgArrowPrev */
  'fa543b3b-2cfe-4322-a765-6649c123cc79': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/fa543b3b-2cfe-4322-a765-6649c123cc79.svg',
  /** imgVector3 */
  'fa610dc8-ec2a-4870-b414-543153fa60de': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/fa610dc8-ec2a-4870-b414-543153fa60de.svg',
  /** imgFrame2345 */
  'fb27d394-0ef6-47c2-b0e1-3a8c54f6ba8d': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/fb27d394-0ef6-47c2-b0e1-3a8c54f6ba8d.jpg',
  /** imgVector12 */
  'fb95bdae-8648-4297-ba70-e4e0218dad39': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/fb95bdae-8648-4297-ba70-e4e0218dad39.svg',
  /** imgLine5 */
  'fed68e41-edea-4d01-ab47-8d363e9f2ccb': 'https://junzhisjz.oss-cn-hangzhou.aliyuncs.com/course-elegance-web/figma/fed68e41-edea-4d01-ab47-8d363e9f2ccb.svg',
} as const

export type FigmaAssetId = keyof typeof FIGMA_ASSET_URLS

// ── 具名导出（按代码中原 const 名） ──
export const imgMaskGroup = FIGMA_ASSET_URLS['0359b295-d49d-4f49-bc44-7d218442587a']
export const imgChangeColor6 = FIGMA_ASSET_URLS['06b839aa-049e-4c91-9618-ae30f5a78ecf']
export const imgPolygon5 = FIGMA_ASSET_URLS['06e66e09-59de-444d-a269-0d535ae2f8db']
export const imgEllipse21 = FIGMA_ASSET_URLS['0afb63c9-cae9-4f3f-9fab-dc36bd00b3f5']
export const imgRectangle73 = FIGMA_ASSET_URLS['0b8cdadf-483a-449e-b8fc-0beeaf709f86']
export const DEFAULT_ICON = FIGMA_ASSET_URLS['0c1e3f58-e410-421e-b276-620a8a409367']
export const imgEllipse8 = FIGMA_ASSET_URLS['101f87c7-d776-49a4-8491-a921c12a4cd3']
export const imgEllipse5 = FIGMA_ASSET_URLS['102926a8-ca3e-42db-845a-276b3c78eca6']
export const imgBg1 = FIGMA_ASSET_URLS['136c9c59-2cfc-43b5-ae17-f7ec18d58e7d']
export const imgEllipse11 = FIGMA_ASSET_URLS['14b1d7f4-7b72-48fe-b8db-0bce52ea7028']
export const imgChangeColor5 = FIGMA_ASSET_URLS['15338996-f6d0-4ee4-a05f-d3cbe1d5bbbd']
export const imgRectangle71 = FIGMA_ASSET_URLS['158e29fb-d119-4038-bd28-c3106cd47188']
export const imgPolygon21 = FIGMA_ASSET_URLS['16937530-8ff5-45d1-afca-d52d630c05ad']
export const imgPolygon5_17d0f8ad = FIGMA_ASSET_URLS['17d0f8ad-cc51-432c-bec3-573807676032']
export const imgVector25 = FIGMA_ASSET_URLS['1844d397-9a21-4a53-83f7-a467635a94c9']
export const imgClose = FIGMA_ASSET_URLS['1a579e03-3e5e-4dab-89a8-fa500598a994']
export const imgPolygon23 = FIGMA_ASSET_URLS['1acc71ea-bb6b-4882-8465-f90948c7111e']
export const imgGroup2259 = FIGMA_ASSET_URLS['1b6cc167-84da-49d0-8cfd-dd201be220c9']
export const imgVector = FIGMA_ASSET_URLS['1c09237b-6509-497e-8a5e-a3f7236d967b']
export const imgVector8 = FIGMA_ASSET_URLS['1d39be78-cbe2-4922-94f8-b9c296bc2193']
export const imgPolygon29 = FIGMA_ASSET_URLS['1ec8f5ad-9ddd-4018-a65d-c81bbd7796b1']
export const imgVector5 = FIGMA_ASSET_URLS['1f6ede40-6206-41df-bc6e-afa473656418']
export const imgPanelDecoRose = FIGMA_ASSET_URLS['209de71f-6b7e-4e59-8e82-3590f2da1286']
export const imgRectangle70 = FIGMA_ASSET_URLS['21eeb55e-8c05-4565-aefb-0b1508a6b37b']
export const imgLine6 = FIGMA_ASSET_URLS['227b20ab-480a-4c99-b16e-1e8016c06630']
export const imgRectangle74 = FIGMA_ASSET_URLS['243c156b-bb06-415b-9484-c07e0a280f73']
export const imgVector7 = FIGMA_ASSET_URLS['25102bda-e39e-4850-b13d-91567556170a']
export const imgFengYi = FIGMA_ASSET_URLS['275448fd-0e78-4fbd-8e10-14c6e4a80c41']
export const imgFindIconHover = FIGMA_ASSET_URLS['2767f9b6-4d9e-4bcd-becb-a6c0b832d30b']
export const imgSubtract = FIGMA_ASSET_URLS['284ec805-acbd-4bc9-854e-f4e3e02c8e10']
export const imgSubtract1 = FIGMA_ASSET_URLS['28e14736-30f3-42b5-9b4f-079d4ea211ed']
export const imgEllipse21_292be76b = FIGMA_ASSET_URLS['292be76b-ab05-4a98-a528-03a6348e8e0b']
export const imgEllipse6 = FIGMA_ASSET_URLS['29f3b15a-a7de-4bc6-8f7c-9dbade91e6dc']
export const imgEllipse9 = FIGMA_ASSET_URLS['2aa5fe99-9004-40e8-ae5c-44763820dcb7']
export const imgMoutai = FIGMA_ASSET_URLS['2b02d30f-7551-4e35-8354-5ea38680dffd']
export const imgRectangle72 = FIGMA_ASSET_URLS['2c89df72-194c-4d0e-a621-ca859fb4115b']
export const imgCertPractical = FIGMA_ASSET_URLS['2d36311a-4dce-4acb-8b67-917e424b32a7']
export const imgEllipse16 = FIGMA_ASSET_URLS['2d742528-0b52-4def-9d78-eab5ce59319d']
export const imgByd = FIGMA_ASSET_URLS['305ae268-1ff6-4718-acee-acff1ad887b9']
export const imgEllipse7 = FIGMA_ASSET_URLS['32502c47-83ec-4847-b0ad-3b355437b381']
export const imgRectangle55 = FIGMA_ASSET_URLS['34141124-3ea5-44f4-9510-ca96827e1455']
export const imgVector2 = FIGMA_ASSET_URLS['342f48d3-efda-4bf3-bd11-001854bd112f']
export const imgVector_3490b0ba = FIGMA_ASSET_URLS['3490b0ba-bfe6-41b7-9d4d-021dce22515e']
export const imgVector3 = FIGMA_ASSET_URLS['35cd0140-214b-44cb-80bc-7235427a2a72']
export const CHAT_IMG_FOOTER_WAVE = FIGMA_ASSET_URLS['3622e959-8cf2-44e6-86d8-2c0c650d3bf2']
export const imgVector2_36866b94 = FIGMA_ASSET_URLS['36866b94-c0ef-4121-9abf-a499f86d3e55']
export const imgEllipse29 = FIGMA_ASSET_URLS['36eac67f-ff83-4b43-96ec-2f1cddbc0231']
export const imgPolygon27 = FIGMA_ASSET_URLS['3855b2eb-0072-4089-b688-f462d8ddbe68']
export const imgPolygon22 = FIGMA_ASSET_URLS['39d36b8a-30ca-44a4-9946-e8c7b0a40ace']
export const imgVector7_3a72a0db = FIGMA_ASSET_URLS['3a72a0db-8cb1-4f7b-8159-b1882670e742']
export const imgEllipse6_3b568c25 = FIGMA_ASSET_URLS['3b568c25-2623-4cf2-8c6d-93a9a64bd337']
export const imgVector4 = FIGMA_ASSET_URLS['3c22f134-7722-48e8-b7c4-3b967516018f']
export const imgZoom = FIGMA_ASSET_URLS['3c26564e-246b-401e-b892-b335144395fa']
export const imgRectangle69 = FIGMA_ASSET_URLS['3ec5868a-dc72-4703-a421-816a62b40f55']
export const imgPolygon13 = FIGMA_ASSET_URLS['3f413c42-f2f0-450d-9303-ba48ce28fd85']
export const imgVideoThumb = FIGMA_ASSET_URLS['40609071-034c-41fd-924d-bf1f540a463a']
export const imgFrame2347 = FIGMA_ASSET_URLS['41c94bd9-9493-42b4-8f4d-ae8115095686']
export const imgRectangle65 = FIGMA_ASSET_URLS['43a800ee-ce0a-406f-86e7-ca07ad50ee68']
export const imgLogo = FIGMA_ASSET_URLS['43d9fdc7-8e55-4692-abf2-a67cf644b08e']
export const imgEllipse12 = FIGMA_ASSET_URLS['443e6b0c-74db-4c4b-9d80-5fe95cbd5c61']
export const imgFooterLogo = FIGMA_ASSET_URLS['44c5e16b-41d6-4b7a-8b1a-6914f75d8a97']
export const imgVector1 = FIGMA_ASSET_URLS['454bcfc2-8ca2-4fe1-984a-0c0327325084']
export const imgChangeColor = FIGMA_ASSET_URLS['45977bba-a9a1-4b7f-a1e1-86ac3619a2c4']
export const imgGroup15 = FIGMA_ASSET_URLS['48b268f5-16e7-4df1-9b50-0c79f5dd753f']
export const imgRectangle78 = FIGMA_ASSET_URLS['49da916d-79f5-466f-8264-8826d843398d']
export const imgEllipse14 = FIGMA_ASSET_URLS['4cb927ee-4ed9-4fe5-ab30-8b78022502ed']
export const imgLine7 = FIGMA_ASSET_URLS['4d8bee13-9228-49e7-9cb8-2bef92f8a90b']
export const imgEllipse10 = FIGMA_ASSET_URLS['4e358cdd-f3f5-4b2f-9891-68b7f6072011']
export const imgPolygon19 = FIGMA_ASSET_URLS['507b5db8-e9b5-4b3a-a9e5-0e8a81fafe21']
export const imgVector4_517dd67a = FIGMA_ASSET_URLS['517dd67a-e0bd-471f-b6d4-9da291768818']
export const imgEllipse13 = FIGMA_ASSET_URLS['52540fae-64aa-42a8-b7f2-d82a1afce7bb']
export const imgEllipse23 = FIGMA_ASSET_URLS['52a0fa23-a5fa-4a3e-ba3c-591394835f19']
export const imgImage141 = FIGMA_ASSET_URLS['534ce254-7a87-4011-ae58-28029b670d62']
export const imgShare = FIGMA_ASSET_URLS['535239be-c2b1-4e98-a964-3dea8dc08b37']
export const imgSubtract2 = FIGMA_ASSET_URLS['54d243bb-6e1d-4632-a80a-5a06b2cf6a43']
export const imgEllipse8_551a00c1 = FIGMA_ASSET_URLS['551a00c1-39b2-4ac7-b231-7c751cefcda3']
export const imgRectangle68 = FIGMA_ASSET_URLS['5732af1d-980c-4d29-a882-4a874101921a']
export const imgVector2_58b24577 = FIGMA_ASSET_URLS['58b24577-42b6-42fe-ab26-8a76cbdb2396']
export const imgLine7_591c2ba2 = FIGMA_ASSET_URLS['591c2ba2-a23c-415a-9214-577cc0ef786d']
export const imgVector2_596aaba9 = FIGMA_ASSET_URLS['596aaba9-b01b-4843-8c01-676a8b172270']
export const imgChangeColor7 = FIGMA_ASSET_URLS['59a3ab6a-9109-4c8a-aa41-986d01c011a4']
export const imgGroup2259_5bb5f5fb = FIGMA_ASSET_URLS['5bb5f5fb-a3fe-400c-9237-c0bc96e4495d']
export const imgMask = FIGMA_ASSET_URLS['5d786d00-87c5-4104-8913-c5acfac79bb0']
export const imgGroup88 = FIGMA_ASSET_URLS['5f89e676-944c-4567-ac8e-a5021685ffec']
export const imgFrame2344 = FIGMA_ASSET_URLS['637e6b27-2ae5-41df-9919-a600b3a4aa72']
export const imgCertCompletion = FIGMA_ASSET_URLS['642cdb1f-fa80-47e4-b711-a2d5d3f3139b']
export const imgEllipse21_6497f0f3 = FIGMA_ASSET_URLS['6497f0f3-6d4d-4846-befc-21a1727ce122']
export const imgVector6 = FIGMA_ASSET_URLS['664d7d91-baca-4650-a2e2-b830ab476f39']
export const imgLiSiYi = FIGMA_ASSET_URLS['66d92e3e-5f21-4cdd-b3bc-58f725a6b38b']
export const imgEllipse8_6a1498e9 = FIGMA_ASSET_URLS['6a1498e9-f747-40bc-96b6-11cb613a3ad3']
export const imgSubtract3 = FIGMA_ASSET_URLS['6b959707-e03d-42c3-bbe5-91cef3122f8f']
export const imgRectangle68_6c19ab87 = FIGMA_ASSET_URLS['6c19ab87-3e5d-4394-a754-9227720f3486']
export const imgGroup = FIGMA_ASSET_URLS['6c4ad8ce-2e5c-4cae-b6c6-75ce16fab5c3']
export const imgRectangle28 = FIGMA_ASSET_URLS['6cde60df-b7c9-4492-ad20-0c60dc4f5518']
export const imgVector4_6dd3baa3 = FIGMA_ASSET_URLS['6dd3baa3-026e-42d8-a94f-5c2791784816']
export const imgGroup2326 = FIGMA_ASSET_URLS['6fa242cf-8c7e-4d79-bc2a-db1ffc042109']
export const imgRectangle73_70142580 = FIGMA_ASSET_URLS['70142580-b88a-4cfe-8578-0dabe1f32260']
export const imgEllipse13_71460c5a = FIGMA_ASSET_URLS['71460c5a-ac24-4a23-aee1-05ff3c6b15d6']
export const imgPolygon25 = FIGMA_ASSET_URLS['716080d7-d501-428c-bebf-a209a77d978e']
export const imgUserAvatar = FIGMA_ASSET_URLS['71fae35b-0423-4614-bce6-e04d695b89d8']
export const imgPolygon7 = FIGMA_ASSET_URLS['75bc15fc-a154-4637-9fba-e86d38ddcfb7']
export const imgEllipse22 = FIGMA_ASSET_URLS['78279ca5-2f3a-4f0e-99c6-9b34054ed94a']
export const imgLayer11 = FIGMA_ASSET_URLS['78b2cbf2-497e-42e9-bab0-f92e42f184fd']
export const imgRectangle77 = FIGMA_ASSET_URLS['7a27b065-8fca-477f-8b22-c4f3a2cf7597']
export const imgRectangle30 = FIGMA_ASSET_URLS['7bceae56-80f9-45d4-b751-45a71446aed7']
export const imgPolygon19_7cf4ed43 = FIGMA_ASSET_URLS['7cf4ed43-df23-43ec-801e-ec8cbe77c65f']
export const imgEllipse9_7d65979c = FIGMA_ASSET_URLS['7d65979c-55f8-44df-9b11-e347f6c70661']
export const imgDownload = FIGMA_ASSET_URLS['7ebbc20a-3a0e-4a4f-bf15-b28b0d2a8898']
export const CHAT_IMG_TOP_WAVE = FIGMA_ASSET_URLS['7ecec3f3-7f18-4265-a2b4-bb9f7abca8b6']
export const imgVector4_7ff88d32 = FIGMA_ASSET_URLS['7ff88d32-e82e-40d3-98d3-8f370f6ae99a']
export const imgVector5_80640101 = FIGMA_ASSET_URLS['80640101-2566-498b-a3a6-145d2fe488ad']
export const imgVector2_808badba = FIGMA_ASSET_URLS['808badba-3dcf-469e-8805-04724c422932']
export const imgEllipse10_80d81a7b = FIGMA_ASSET_URLS['80d81a7b-03a6-41c7-8b44-3ea9cd49c9d8']
export const imgVector9 = FIGMA_ASSET_URLS['8115e399-11ab-4013-a968-4bcbe871d901']
export const imgEllipse23_81e472a8 = FIGMA_ASSET_URLS['81e472a8-f6e6-49d5-8767-82d8286bfd36']
export const imgPolygon20 = FIGMA_ASSET_URLS['8252a530-19b2-4975-b366-7a9a761eca05']
export const imgVector6_83c839c8 = FIGMA_ASSET_URLS['83c839c8-2fed-466e-992b-5a4605012d7b']
export const imgGroup2328 = FIGMA_ASSET_URLS['85198bfb-21d0-4e41-a9eb-2a5deb625210']
export const imgEllipse9_86e1469e = FIGMA_ASSET_URLS['86e1469e-756a-4d79-ad74-3f8c97a48781']
export const imgGroup16 = FIGMA_ASSET_URLS['86f6ad48-3c7f-4306-9631-59c19c2e31f5']
export const imgChevronActive = FIGMA_ASSET_URLS['879ea4f3-98f7-4e63-842e-d652cec7da14']
export const imgPolygon5_8864497a = FIGMA_ASSET_URLS['8864497a-cda2-4721-936e-fde6b60a53da']
export const imgVector4_88cf2f62 = FIGMA_ASSET_URLS['88cf2f62-dee7-4bf3-9c86-673960c26938']
export const imgPlay = FIGMA_ASSET_URLS['8c60003c-7082-4937-8037-6ef06cef63c0']
export const imgVector1_8dd11784 = FIGMA_ASSET_URLS['8dd11784-b339-4c24-a3af-467d6f5db146']
export const imgRectangle72_9030088b = FIGMA_ASSET_URLS['9030088b-6921-44b1-9a8f-221091df1925']
export const imgPolygon24 = FIGMA_ASSET_URLS['914e7c43-1c9b-4b8f-a6bf-cafe9e44f949']
export const imgVector2_916f7acd = FIGMA_ASSET_URLS['916f7acd-9593-4812-af12-fa2667bacbea']
export const imgFrame2346 = FIGMA_ASSET_URLS['93f06760-5c2f-43ef-bb62-e86f67803e9b']
export const imgPolygon20_972c856e = FIGMA_ASSET_URLS['972c856e-6e78-44b2-ad77-cb9ea142b868']
export const imgEllipse15 = FIGMA_ASSET_URLS['98f4eb73-e0ec-438e-87cf-6308712902f0']
export const imgGroup15_9949021d = FIGMA_ASSET_URLS['9949021d-afd6-4d7c-aab7-cd8dd40fc8aa']
export const imgLine5 = FIGMA_ASSET_URLS['9bc7fa31-4ba6-499c-857b-190b6a457200']
export const imgPolygon12 = FIGMA_ASSET_URLS['9d089184-6a84-490d-b0c5-8177f32f6197']
export const imgVector3_9d957ef2 = FIGMA_ASSET_URLS['9d957ef2-980b-48cc-8beb-c3269ba67b98']
export const imgClose_9efc86b7 = FIGMA_ASSET_URLS['9efc86b7-bd67-4599-9643-789309333d49']
export const imgPolygon21_a09d0909 = FIGMA_ASSET_URLS['a09d0909-a77e-4cbd-a250-cbaea7abe84b']
export const imgVector3_a0d528cb = FIGMA_ASSET_URLS['a0d528cb-eca0-4ea5-9c03-322c05354031']
export const imgClose_a115e69e = FIGMA_ASSET_URLS['a115e69e-f717-48db-bad3-644a2de212ae']
export const imgPolygon5_a1a3d8f9 = FIGMA_ASSET_URLS['a1a3d8f9-af5c-4bce-99b1-63b56e744193']
export const imgPolygon5_a1c9aff4 = FIGMA_ASSET_URLS['a1c9aff4-7e5e-401b-b62d-cf1bbb636247']
export const imgEllipse6_a2d0583d = FIGMA_ASSET_URLS['a2d0583d-e020-46ae-a82b-1f78e3cba5f4']
export const imgLine5_a457ffd0 = FIGMA_ASSET_URLS['a457ffd0-de0a-4c7f-ae7e-e23eb1d97978']
export const imgSubtract6 = FIGMA_ASSET_URLS['a4c6da10-7da8-46e4-85ab-7bb81f8cec05']
export const imgPolygon6 = FIGMA_ASSET_URLS['a63554c3-8372-4a06-802f-8c1af3edc6a3']
export const imgEllipse5_a656ac7b = FIGMA_ASSET_URLS['a656ac7b-db36-4e7f-8c0b-756cf614764f']
export const imgRectangle71_a8c2e8db = FIGMA_ASSET_URLS['a8c2e8db-4e32-47d6-bf10-ecbc1a439196']
export const imgPanelDecoBrown = FIGMA_ASSET_URLS['aa07ff24-0796-493a-9648-b6d769d92b41']
export const imgPolygon26 = FIGMA_ASSET_URLS['ac915ea3-7df0-40af-b573-444a9505f3e7']
export const imgEllipse5_adb05045 = FIGMA_ASSET_URLS['adb05045-1f62-4dd6-9126-54e98663c98e']
export const imgArrowNext = FIGMA_ASSET_URLS['adf28159-0a9c-4cfb-b6b1-5c581cc8e345']
export const imgMentorCardArrowRight = FIGMA_ASSET_URLS['ae72ebd6-7c6a-4ab8-bdd6-d35906a57344']
export const imgClose_ae82104b = FIGMA_ASSET_URLS['ae82104b-6cec-4ba9-b341-73d4d30c2a84']
export const imgInfo = FIGMA_ASSET_URLS['af7b44f6-cf1a-40fd-b979-0ed4e4104668']
export const imgSubtract4 = FIGMA_ASSET_URLS['b0b4e4c0-0bf9-4abd-bbbd-8636fb9ed65b']
export const imgAiAvatar = FIGMA_ASSET_URLS['b0e7047a-859e-428d-bc68-bb66ed14253e']
export const imgPolygon4 = FIGMA_ASSET_URLS['b16aa013-23b0-4078-9c15-744a5c9d6423']
export const imgWangQuan = FIGMA_ASSET_URLS['b18bcb6a-79ca-4b74-a5f8-36ebe16d9d6d']
export const imgCertFeatured = FIGMA_ASSET_URLS['b25b0e19-8c15-465f-8290-f5bc804c920b']
export const imgPolygon6_b2f240ef = FIGMA_ASSET_URLS['b2f240ef-3632-4ce5-a95a-2ee6b8b29c9c']
export const imgEllipse9_b58fce63 = FIGMA_ASSET_URLS['b58fce63-0f3c-461e-a925-2274b3b12000']
export const imgEllipse21_b63f7cff = FIGMA_ASSET_URLS['b63f7cff-953f-49f6-ae3d-6d1f97b171cf']
export const imgGroup18 = FIGMA_ASSET_URLS['b6d8a46e-4421-4395-b413-07dc564a7691']
export const imgChevron = FIGMA_ASSET_URLS['b7a4e9d0-df1a-4fd0-ba67-750772eca132']
export const imgLaopu = FIGMA_ASSET_URLS['b7ae8be9-11a8-4580-a596-79b06ab8e5fa']
export const imgEllipse31 = FIGMA_ASSET_URLS['b81c0dee-f5bf-498c-9a49-8f665dece29f']
export const imgPanelDecoGold = FIGMA_ASSET_URLS['b96663c2-bd5e-4c68-8e14-b482a6f8b1a4']
export const img1765582651 = FIGMA_ASSET_URLS['bba60469-cdc3-4c2d-9f43-0d8cb9a5915f']
export const imgEllipse29_bbc2b599 = FIGMA_ASSET_URLS['bbc2b599-4f6c-4903-9766-3df52d53639b']
export const imgChangeColor4 = FIGMA_ASSET_URLS['bc1f70cf-ed64-4bfe-b6d1-fd85ac6319ed']
export const imgEllipse10_bdcce43f = FIGMA_ASSET_URLS['bdcce43f-5f9c-4636-825d-3834a04565a7']
export const imgGroup15_bdd56929 = FIGMA_ASSET_URLS['bdd56929-762e-4d5d-87f6-d6d920737887']
export const imgHonorsGlow = FIGMA_ASSET_URLS['bdf676f7-68f2-487f-80b3-9ab42d5de027']
export const imgChangeColor1 = FIGMA_ASSET_URLS['bec90687-d97e-4674-af1c-0dc0aeeaaa3b']
export const imgEllipse28 = FIGMA_ASSET_URLS['c02ed49c-8135-48ff-8056-da00f30ae27a']
export const imgEllipse12_c0e50a75 = FIGMA_ASSET_URLS['c0e50a75-086d-4a5a-901e-2f1f32a62b14']
export const imgPolygon24_c1491d61 = FIGMA_ASSET_URLS['c1491d61-21fb-4ce1-9ec5-37b32c5e1c69']
export const imgPolygon28 = FIGMA_ASSET_URLS['c54183f0-bb6d-4d9d-8956-0eb4f320e255']
export const imgLogo_c610eb94 = FIGMA_ASSET_URLS['c610eb94-9a7e-4952-894e-0a9c864b1cfe']
export const imgSend = FIGMA_ASSET_URLS['c762ddbb-640c-446e-b621-294fb5039bcf']
export const imgLaopuMask = FIGMA_ASSET_URLS['c766cfa7-a1fd-4fe0-88c6-f8e51791c93c']
export const imgMentorCardArrowLeft = FIGMA_ASSET_URLS['c8087ad3-e4d4-43b9-ab6a-fc721eeca992']
export const imgVector3_c86afa68 = FIGMA_ASSET_URLS['c86afa68-0e9e-425b-8b36-99e685c7f902']
export const imgVector3_cdd8788b = FIGMA_ASSET_URLS['cdd8788b-62ed-4e59-82e3-bd737877887d']
export const imgRectangle45 = FIGMA_ASSET_URLS['cdf3d372-b36f-4441-b4b3-d0d9db66ce74']
export const imgPolygon22_ced911c9 = FIGMA_ASSET_URLS['ced911c9-219b-4277-bc7f-475b74e3deb8']
export const imgVector24 = FIGMA_ASSET_URLS['cf4e328a-97e2-4bf5-bc4d-9f7d0477d271']
export const imgPolygon3 = FIGMA_ASSET_URLS['cf7da34e-75f5-46a8-b214-24e33c30910f']
export const imgToken = FIGMA_ASSET_URLS['cf85bbec-7fad-404f-bb97-58e1520eecd3']
export const imgPolygon4_cfaeb823 = FIGMA_ASSET_URLS['cfaeb823-e0ef-4202-afe5-f79e8083b84b']
export const imgLine6_d001278a = FIGMA_ASSET_URLS['d001278a-222b-4d6d-b39f-81dc26c22844']
export const imgRectangle72_d02de1b9 = FIGMA_ASSET_URLS['d02de1b9-5bea-45ad-90ca-4b332c3fe338']
export const imgPolygon23_d0335f4c = FIGMA_ASSET_URLS['d0335f4c-df72-4ed0-a712-958fc7e124eb']
export const imgGroup2326_d04771c4 = FIGMA_ASSET_URLS['d04771c4-6334-4a47-896c-b081f2ee803d']
export const imgEllipse22_d04cf3a7 = FIGMA_ASSET_URLS['d04cf3a7-75b0-4509-bac3-3700a1b506f7']
export const imgRectangle66 = FIGMA_ASSET_URLS['d0915130-31b7-4b6d-a197-1026f7acbee2']
export const imgEllipse28_d156663b = FIGMA_ASSET_URLS['d156663b-9555-4428-9623-60a6981285f1']
export const imgChangeColor9 = FIGMA_ASSET_URLS['d2240703-4e41-422e-986c-227f7cbc3149']
export const imgClose_d30a44e4 = FIGMA_ASSET_URLS['d30a44e4-d7f0-4e04-976d-21a10f3b9e8f']
export const imgVector4_d326ed44 = FIGMA_ASSET_URLS['d326ed44-8ef4-4013-872c-e09e800f7f84']
export const imgEllipse11_d36fe6c1 = FIGMA_ASSET_URLS['d36fe6c1-79a9-4932-b299-a41eebc62cc2']
export const imgEllipse20 = FIGMA_ASSET_URLS['d4211dc4-4fc2-4dad-8b92-7775961e4db5']
export const imgEllipse10_d51107c5 = FIGMA_ASSET_URLS['d51107c5-81f5-4073-b945-ac6e1bbd4f61']
export const imgChangeColor8 = FIGMA_ASSET_URLS['d59487f1-4985-4cbc-b029-22fea5684293']
export const imgVector_d66942ea = FIGMA_ASSET_URLS['d66942ea-9376-446e-961e-988db2d598f4']
export const imgVector23 = FIGMA_ASSET_URLS['d71bdc94-d905-4e90-a8d6-7141da5a8e4e']
export const imgRectangle29 = FIGMA_ASSET_URLS['d74692a2-9dec-4231-8475-fec4e1bf2890']
export const imgPolygon25_d925c4e8 = FIGMA_ASSET_URLS['d925c4e8-6414-4a25-ba5f-b3c80a7ec132']
export const imgRectangle32 = FIGMA_ASSET_URLS['dafe2c9b-821b-4f97-8057-3b97af4f5d4f']
export const imgVector11 = FIGMA_ASSET_URLS['dc34b6f8-5141-4e15-9464-a20c4ea04e77']
export const img1765582651_debcd19c = FIGMA_ASSET_URLS['debcd19c-aa99-41b1-a730-470dcf8bea3f']
export const imgPolygon12_deffc415 = FIGMA_ASSET_URLS['deffc415-e326-4152-ab74-54f6911fa745']
export const imgSubtract5 = FIGMA_ASSET_URLS['df2af461-14e1-4805-89fc-f7fa1b0029e9']
export const imgFindIconDefault = FIGMA_ASSET_URLS['e218a2d9-f5b8-4d1d-8d52-75d12a752984']
export const imgEllipse30 = FIGMA_ASSET_URLS['e26d5f8e-6579-431b-8bae-ca48c68e3c5e']
export const imgAvatar = FIGMA_ASSET_URLS['e95ce99c-300a-43ca-afa3-f9a44e38ac4e']
export const imgRectangle44 = FIGMA_ASSET_URLS['eb08056d-6fbb-4e71-a092-b690d0e26107']
export const imgDownload_ecf1a695 = FIGMA_ASSET_URLS['ecf1a695-6c84-4441-bd32-5c58bb03ce4b']
export const imgGroup17 = FIGMA_ASSET_URLS['ef4b427a-a694-4bd1-bd81-b1f6c98dfd81']
export const imgVector8_ef8e0c7f = FIGMA_ASSET_URLS['ef8e0c7f-c7c2-4268-80b5-67d309610bc0']
export const imgVector10 = FIGMA_ASSET_URLS['f00239cc-1db4-428c-8e2a-30365c10e3c1']
export const imgLine8 = FIGMA_ASSET_URLS['f1c1d922-2d4d-4dff-9feb-b8c5c3bfccdd']
export const imgRectangle3 = FIGMA_ASSET_URLS['f334f297-6df7-453f-aec4-2ee34d382a3d']
export const imgChangeColor2 = FIGMA_ASSET_URLS['f38fa8e3-3c6a-400e-9144-469aa3ca04ef']
export const imgVector1_f5203707 = FIGMA_ASSET_URLS['f5203707-2a06-4fc3-9045-291d48a30c7d']
export const imgPolygon1 = FIGMA_ASSET_URLS['f5674d15-082b-4065-b2cd-ef72d8d5a56b']
export const img202605260524141 = FIGMA_ASSET_URLS['f6b7884a-7fa4-4894-b72c-a519155346aa']
export const imgEllipse20_f6e2cf06 = FIGMA_ASSET_URLS['f6e2cf06-ebe8-4246-8a1d-eb450e7465ae']
export const imgRectangle55_f70d2c47 = FIGMA_ASSET_URLS['f70d2c47-70e7-4364-956f-69d4c10a6766']
export const imgChangeColor3 = FIGMA_ASSET_URLS['f9954b12-d523-4a1d-bc24-dda1c47dccb0']
export const imgArrowPrev = FIGMA_ASSET_URLS['fa543b3b-2cfe-4322-a765-6649c123cc79']
export const imgVector3_fa610dc8 = FIGMA_ASSET_URLS['fa610dc8-ec2a-4870-b414-543153fa60de']
export const imgFrame2345 = FIGMA_ASSET_URLS['fb27d394-0ef6-47c2-b0e1-3a8c54f6ba8d']
export const imgVector12 = FIGMA_ASSET_URLS['fb95bdae-8648-4297-ba70-e4e0218dad39']
export const imgLine5_fed68e41 = FIGMA_ASSET_URLS['fed68e41-edea-4d01-ab47-8d363e9f2ccb']

/** 按 Figma asset-id 取 OSS URL */
export function figmaAssetUrl(id: FigmaAssetId): string {
  return FIGMA_ASSET_URLS[id]
}
