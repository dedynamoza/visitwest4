import { Ratings } from '../types';

export function generateSummary(ratings: Ratings): string {
    const { speed, stability, support, price, overall } = ratings;
    const values = Object.values(ratings);
    
    // If all zero, return prompt
    if (values.every(r => r === 0)) {
        return "Please provide ratings to generate an automatic summary.";
    }

    let text: string[] = [];
    const avg = values.reduce((a, b) => a + b, 0) / values.length;

    // Speed
    if (speed <= 2) text.push(`<span class="text-red-600 font-bold">Pelanggan merasa kecepatan internet sangat lambat.</span>`);
    else if (speed === 3) text.push(`Kecepatan internet dirasa cukup baik, namun kadang melambat.`);
    else text.push(`Kecepatan internet dinilai cepat dan memuaskan.`);

    // Stability
    if (stability <= 2) text.push(`<span class="text-red-600 font-bold">Koneksi sering tidak stabil/RTO.</span>`);
    else if (stability === 3) text.push(`Koneksi cukup stabil, gangguan minor.`);
    else text.push(`Koneksi internet sangat stabil.`);

    // Support
    if (support <= 2) text.push(`<span class="text-red-600 font-bold">Layanan support lambat respon.</span>`);
    else if (support === 3) text.push(`Layanan support cukup responsif.`);
    else text.push(`Layanan support sangat membantu dan ramah.`);

    // Price
    if (price <= 2) text.push(`<span class="text-red-600 font-bold">Harga terlalu mahal vs kualitas.</span>`);
    else if (price === 3) text.push(`Harga standard.`);
    else text.push(`Harga sangat worth it.`);

    // Overall tone
    let conclusion = "";
    if (avg <= 2.5) conclusion = `<span class="text-red-600 font-bold block mt-2">KESIMPULAN: Kepuasan rendah. Perlu tindak lanjut segera.</span>`;
    else if (avg < 4) conclusion = `<span class="text-gray-700 block mt-2">KESIMPULAN: Cukup puas, perlu maintenance rutin.</span>`;
    else conclusion = `<span class="text-green-600 font-bold block mt-2">KESIMPULAN: Sangat Puas (Promoter).</span>`;

    return text.join(" ") + " " + conclusion;
}