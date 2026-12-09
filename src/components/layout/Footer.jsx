import React from "react";

function Footer() {
  return (
    <div className="bg-slate-50 border-t border-slate-200 py-8 px-4 text-slate-600 md:px-8 md:py-10 lg:grid lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-x-10 lg:gap-y-8">
      <p className="text-sm leading-relaxed font-normal">
        Suv Bahosi: O'zbekistondagi ichimliklarni baholash va solishtirish uchun
        mustaqil sayt. Bu yerda hech narsa sotilmaydi. Maqsadimiz:
        foydalanuvchilar haqiqiy tajribasi asosida narxiga arziydigan ichimlikni
        topishga yordam berish.
      </p>
      <br className="lg:hidden" />
      <p className="text-sm leading-relaxed font-normal">
        Saytdagi izohlar va baholar foydalanuvchilarning shaxsiy fikri bo'lib,
        Suv Bahosi ularning fikrini ifodalamaydi. Brend nomlari, logotiplari va
        savdo belgilari tegishli egalariga tegishli. Ular faqat mahsulotni
        aniqlash uchun ishlatiladi va biz bu kompaniyalar bilan bog'liq emasmiz.
        Narxlar, hajm va tarkib haqidagi ma'lumotlar o'zgarishi mumkin. Xarid
        qilishdan oldin mahsulot etiketkasi va do'kondagi narxni tekshiring.
        Sayt ma'lumotlari tibbiy maslahat emas.
      </p>
      <br className="lg:hidden" />
      <p className="text-xs leading-relaxed font-medium text-slate-500">
        © 2026 Suv Bahosi. Barcha huquqlar himoyalangan. Sayt dizayni, kodi va
        matnlari izosiz nusxa ko'chirish va tarqatish uchun mo'ljallanmagan.
        Foydalanuvchi qoldirgan izoh uchun mualliflik huquqi izoh egasida
        qoladi.
      </p>
      <br className="lg:hidden" />
      <h3 className="pt-5 border-t border-slate-200 font-bold text-sky-950 lg:col-span-3 lg:pt-6"> Aloqa va shikoyatlar uchun: alibekpirnafasov557@gmail.com</h3>
    </div>
  );
}

export default Footer;