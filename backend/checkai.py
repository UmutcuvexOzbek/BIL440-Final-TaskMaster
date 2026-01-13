import google.generativeai as genai

# BURAYA KENDİ KEYİNİ YAPIŞTIR
genai.configure(api_key="AIzaSyD7GbB6Ks-32SwcM122zfIXewzwwFII7fo")

print("Erişilebilir Modeller Listeleniyor...")
try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
except Exception as e:
    print(f"Hata oluştu: {e}")