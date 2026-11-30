export interface GalleryCategory {
  id: string;
  title: string;
  images: string[];
}

export const galleryCategories: GalleryCategory[] = [
  {
    id: "people",
    title: "Gallery",
    images: [
      "/assets/images/Gallery/Peeps1.jpg",
      "/assets/images/Gallery/Peeps2.jpg",
      "/assets/images/Gallery/Peeps3.jpg",
      "/assets/images/Gallery/Peeps4.jpg",
      "/assets/images/Gallery/Peeps5.jpg",
      "/assets/images/Gallery/Peeps6.jpg",
      "/assets/images/Gallery/Peeps7.jpg",
      "/assets/images/Gallery/Peeps8.jpg",
      "/assets/images/Gallery/Peeps9.jpg",
      "/assets/images/Gallery/Peeps10.jpg",
      "/assets/images/Gallery/Peeps11.jpg",
      "/assets/images/Gallery/Peeps12.jpg",
      "/assets/images/Gallery/Peeps13.jpg",
      "/assets/images/Gallery/Peeps14.jpg",
      "/assets/images/Gallery/Peeps15.jpg",
      "/assets/images/Gallery/Peeps16.jpg",
      "/assets/images/Gallery/Peeps17.jpg",
      "/assets/images/Gallery/Peeps18.jpg",
      "/assets/images/Gallery/Peeps19.jpg",
      "/assets/images/Gallery/Peeps20.jpg",
      "/assets/images/Gallery/Peeps21.jpg",
      "/assets/images/Gallery/Peeps22.jpg",
      "/assets/images/Gallery/Peeps23.jpg",
      "/assets/images/Gallery/Peeps24.jpg",
      "/assets/images/Gallery/Peeps25.jpg",
      "/assets/images/Gallery/House17.jpg"
    ]
  },
  {
    id: "reunion-day1",
    title: "Abioye Family Reunion 2024 - Day 1",
    images: [
      "/assets/images/Gallery/DSC_8561.jpg",
      "/assets/images/Gallery/DSC_8562.jpg",
      "/assets/images/Gallery/DSC_8585.jpg",
      "/assets/images/Gallery/DSC_8603.jpg",
      "/assets/images/Gallery/DSC_8613.jpg",
      "/assets/images/Gallery/DSC_8626.jpg",
      "/assets/images/Gallery/DSC_8665.jpg",
      "/assets/images/Gallery/DSC_8670.jpg",
      "/assets/images/Gallery/DSC_8715.jpg",
      "/assets/images/Gallery/DSC_8724.jpg",
      "/assets/images/Gallery/DSC_8730.jpg",
      "/assets/images/Gallery/DSC_8812.jpg",
      "/assets/images/Gallery/DSC_8824.jpg",
      "/assets/images/Gallery/DSC_8827.jpg",
      "/assets/images/Gallery/DSC_8854.jpg",
      "/assets/images/Gallery/DSC_8856.jpg",
      "/assets/images/Gallery/DSC_8868.jpg",
      "/assets/images/Gallery/DSC_8871.jpg",
      "/assets/images/Gallery/DSC_8880.jpg",
      "/assets/images/Gallery/DSC_8905.jpg",
      "/assets/images/Gallery/DSC_8907.jpg"
    ]
  },
  {
    id: "reunion-day2",
    title: "Abioye Family Reunion 2024 - Day 2",
    images: [
      "/assets/images/Gallery/DSC_0006.jpg",
      "/assets/images/Gallery/DSC_0008.jpg",
      "/assets/images/Gallery/DSC_0009.jpg",
      "/assets/images/Gallery/DSC_0010.jpg",
      "/assets/images/Gallery/DSC_0012.jpg",
      "/assets/images/Gallery/DSC_0016.jpg",
      "/assets/images/Gallery/DSC_0017.jpg",
      "/assets/images/Gallery/DSC_0018.jpg",
      "/assets/images/Gallery/DSC_0021.jpg",
      "/assets/images/Gallery/DSC_0038.jpg",
      "/assets/images/Gallery/DSC_0045.jpg",
      "/assets/images/Gallery/DSC_0046.jpg",
      "/assets/images/Gallery/DSC_0047.jpg",
      "/assets/images/Gallery/DSC_0059.jpg",
      "/assets/images/Gallery/DSC_0060.jpg",
      "/assets/images/Gallery/DSC_0073.jpg",
      "/assets/images/Gallery/DSC_0076.jpg",
      "/assets/images/Gallery/DSC_0086.jpg",
      "/assets/images/Gallery/DSC_0087.jpg",
      "/assets/images/Gallery/DSC_0097.jpg",
      "/assets/images/Gallery/DSC_0114.jpg",
      "/assets/images/Gallery/DSC_0115.jpg",
      "/assets/images/Gallery/DSC_0130.jpg",
      "/assets/images/Gallery/DSC_0150.jpg",
      "/assets/images/Gallery/DSC_0153.jpg",
      "/assets/images/Gallery/DSC_0162.jpg",
      "/assets/images/Gallery/DSC_0193.jpg",
      "/assets/images/Gallery/DSC_0194.jpg",
      "/assets/images/Gallery/DSC_0209.jpg",
      "/assets/images/Gallery/DSC_0211.jpg",
      "/assets/images/Gallery/DSC_0227.jpg",
      "/assets/images/Gallery/DSC_0238.jpg",
      "/assets/images/Gallery/DSC_9734.jpg",
      "/assets/images/Gallery/DSC_9737.jpg",
      "/assets/images/Gallery/DSC_9740.jpg",
      "/assets/images/Gallery/DSC_9743.jpg",
      "/assets/images/Gallery/DSC_9744.jpg",
      "/assets/images/Gallery/DSC_9745.jpg",
      "/assets/images/Gallery/DSC_9746.jpg",
      "/assets/images/Gallery/DSC_9748.jpg",
      "/assets/images/Gallery/DSC_9750.jpg",
      "/assets/images/Gallery/DSC_9751.jpg",
      "/assets/images/Gallery/DSC_9754.jpg",
      "/assets/images/Gallery/DSC_9756.jpg",
      "/assets/images/Gallery/DSC_9761.jpg",
      "/assets/images/Gallery/DSC_9764.jpg",
      "/assets/images/Gallery/DSC_9766.jpg",
      "/assets/images/Gallery/DSC_9770.jpg",
      "/assets/images/Gallery/DSC_9771.jpg"
    ]
  }
];

export const allGalleryImages: string[] = [
  ...galleryCategories[0].images,
  ...galleryCategories[1].images,
  ...galleryCategories[2].images
];
