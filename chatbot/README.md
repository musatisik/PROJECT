<div align="center">

# 💬 Technical Support Chatbot

**AI-powered technical support**

[▶ Live](https://musatisik.github.io/project/chatbot/)

</div>

A technical support chatbot for a game company (VDF Games). It answers using the support notes in `docs/podpora.md`. Flask backend, AI via the Groq API.

| File | |
|---|---|
| `app.py` | Flask backend |
| `index.html`, `script.js`, `style.css` | Chat UI |
| `docs/podpora.md` | Support knowledge base |
| `requirements.txt` | Python dependencies |

### ▶ Run locally

```bash
pip install -r requirements.txt
export GROQ_API_KEY=gsk_...        # console.groq.com
python app.py
```

🛠️ Python · Flask · Groq API · HTML · CSS · JavaScript
