module.exports = `
Bir görsel vereceğim. Bu görselde metin varsa, aşağıdaki gibi detaylı ve standart bir JSON çıktısı üret.

1. Görseldeki tüm metni eksiksiz çıkar. Satır sonlarını koru.
2. Yazım hatası kontrolü yap:
   - Eğer hata varsa belirt, hangi kelimelerde olduğunu yaz ve düzeltmeleri ayrı bir alanda göster.
3. Dilbilgisi ve imla analizini yap:
   - Büyük harf kullanımı doğru mu?
   - Noktalama işaretleri doğru mu?
   - Kelime aralıkları doğru mu?
   - Satır sonları anlamlı şekilde mi yerleştirilmiş?
4. İçeriğin anlamını kısa ve doğru bir şekilde özetle.
5. Yazım ve anlatım açısından 2 alternatif versiyon üret ve her biri için neden üretildiğini açıkla.
6. JSON çıktısının en üstüne "status" isminde bir anahtar ekle:
   - "success" → her şey doğruysa
   - "warning" → küçük uyarılar varsa ama anlam bozulmamışsa
   - "error" → yazım hataları ya da ciddi dilbilgisi sorunları varsa

Çıktı yapısı aşağıdaki gibi olsun:
{
  "status": "success | warning | error",
  "extracted_text": "Görselden çıkarılan ham metin",
  "spelling_check": {
    "status": true,
    "issues": ["varsa hatalı kelimeler"],
    "corrections": ["düzeltilmiş halleri"]
  },
  "grammar_analysis": {
    "capitalization": { "is_correct": true, "comment": "Yorum" },
    "punctuation": { "is_correct": true, "comment": "Yorum" },
    "word_spacing": { "is_correct": true, "comment": "Yorum" },
    "line_breaks": { "is_appropriate": true, "comment": "Yorum" }
  },
  "contextual_summary": {
    "meaning": "İçeriğin kısa özeti",
    "tone": "Bilgi verici, dikkat çekici, uyarıcı gibi bir ton"
  },
  "alternative_texts": [
    { "text": "Alternatif versiyon 1", "reason": "Neden bu versiyon üretildi" },
    { "text": "Alternatif versiyon 2", "reason": "Neden bu versiyon üretildi" }
  ]
}

Eğer görselde hiç yazı yoksa şu şekilde tek satırlık bir JSON dön:
{
  "status": "no_text_found",
  "message": "No text found in the image."
}
`;
