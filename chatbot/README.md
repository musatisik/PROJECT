<div align="center">

# 💬 Technická podpora – chatbot

**Yapay zekâ destekli teknik destek · Technická podpora s umělou inteligencí · AI-powered technical support**

[▶ Canlı · Živě · Live](https://musatisik.github.io/project/chatbot/)

</div>

**🇹🇷** Bir oyun firması (VDF Games) için teknik destek sohbet botu. Sorular `docs/podpora.md` içindeki destek bilgilerine göre yanıtlanır. Arka uç Flask, yapay zekâ Groq API üzerinden çalışır.
**🇨🇿** Chatbot technické podpory pro herní firmu (VDF Games). Odpovídá podle podkladů v `docs/podpora.md`. Backend je ve Flasku, AI běží přes Groq API.
**🇬🇧** A technical support chatbot for a game company (VDF Games). It answers using the support notes in `docs/podpora.md`. Flask backend, AI via the Groq API.

| Dosya · Soubor · File | |
|---|---|
| `app.py` | Flask arka uç · Backend · Flask backend |
| `index.html`, `script.js`, `style.css` | Sohbet arayüzü · Rozhraní chatu · Chat UI |
| `docs/podpora.md` | Destek bilgileri · Podklady podpory · Support knowledge |
| `requirements.txt` | Python bağımlılıkları · Závislosti · Dependencies |

### ▶ Çalıştırma · Spuštění · Run

```bash
pip install -r requirements.txt
export GROQ_API_KEY=gsk_...        # console.groq.com
python app.py
```

🛠️ Python · Flask · Groq API · HTML · CSS · JavaScript
