// Data situs: ganti di sini kalau ada perubahan harga, kontak, atau gambar.
const CDN = "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop/i0MwTBgcmYChFb2d/";
const SITE = {
  logo: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop,q=95/i0MwTBgcmYChFb2d/whatsapp-image-2026-01-27-at-11.02.46-aqnVTeYg87GLaYAw.jpeg",
  wa: "628137938131",
  email: "Abuhyundai78@gmail.com",
  phone: "+628137938131",
  social: {
    facebook: "https://www.facebook.com/Abutampandermawan",
    instagram: "https://www.instagram.com/hyundaicenterjogja",
    tiktok: "https://tiktok.com/@hyundaijogja.co",
  },
};
const BRO = "https://www.hyundai.com/content/dam/hyundai/id/";
const PRODUCTS = [
  ["Hyundai Stargazer Cartenz X", "Rp 373.XXX.XXX", "cartenz-x-nb9_2-oBbrNcmhPYT5dvfD.jpg", "id/images/local/hyundai-indonesia/brochure/stargazer-cartenz/STARGAZER_Cartenz_X_Brochure_October2025.pdf"],
  ["Hyundai The New Creta", "Rp 310.XXX.XXX", "nckpnl-tt-cwp_34-k7EF8iEHHl2NmiAr.jpg", "id/images/local/hyundai-indonesia/brochure/new-creta/The-new-CRETA-Brochure.pdf"],
  ["Hyundai Stargazer Cartenz", "Rp 279.XXX.XXX", "cartenz-sk8_2-JJMYXpE1NBha5v20.jpg", "id/images/local/hyundai-indonesia/brochure/stargazer-cartenz/STARGAZER_Cartenz_Brochure_October2025.pdf"],
  ["Hyundai the all-new PALISADE", "Rp 1.134.XXX.XXX", "abyss-black-pearl-lx3_33-pygkfYEJThpe2uEF.jpg", "en/data/marketing/brochure/product/palisade-lx3/The_all-new_PALISADE_Hybrid.pdf"],
  ["Hyundai the all-new KONA Electric", "Rp 567.XXX.XXX", "id-kn-cwp_34-9ftLHAQTE0xCxmwQ.jpg", "id/images/local/hyundai-indonesia/brochure/all-new-kona-electric/The_all_new_KONA_Electric_Brochure-Jan-2025.pdf"],
  ["Hyundai TUCSON", "Rp 657.XXX.XXX", "tc-gs-cwp_34-ETwvsrFnXBADjK90.jpg", "id/images/local/hyundai-indonesia/brochure/upload/november-2024/ver-2/Hyundai-New-TUCSON-Brochure.pdf"],
  ["Hyundai IONIQ 5", "Rp 811.XXX.XXX", "w3t_35-onanX88jKCgjlb37.jpg", "id/images/local/hyundai-indonesia/brochure/ioniq-5/IONIQ5_Brochure_Jan-2025.pdf"],
  ["Hyundai the all-new SANTA FE", "Rp 739.XXX.XXX", "sf-ice-p-cwp_34-jdemfg236O4OvSE9.jpg", "id/images/local/hyundai-indonesia/brochure/all-new-santa-fe/The-all-new-SANTA_FE-Brochure.pdf"],
  ["Hyundai STARIA", "Rp 961.XXX.XXX", "us4idabyss_34-Hpc82i6j6mPNUO11.jpg", "en/data/marketing/brochure/product/staria/STARIA_2025_BROCHURE.pdf"],
  ["Hyundai Stargazer", "Rp 350.XXX.XXX", "ks-2magnetic_34-ZAOZbfruHFPZt1sR.jpg", "id/images/local/hyundai-indonesia/brochure/stargazer/STARGAZER_Brochure-Jan-2025.pdf"],
  ["Hyundai Stargazer X", "Rp 261.XXX.XXX", "ks-gold_34-TTwXFgEAsO3aXskL.jpg", "id/images/local/hyundai-indonesia/brochure/stargazer-x/STARGAZER%20X_BROCHURE_DIGITAL.pdf"],
].map(([name, price, img, pdf]) => ({ name, price, img: CDN + img, pdf: BRO + pdf }));
