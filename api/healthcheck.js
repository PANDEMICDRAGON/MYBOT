export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Content-Type", "application/json");
  const want = ["GEMINI_API_KEY","GROQ_API_KEY","GROQ_API_KEYS","OPENROUTER_API_KEY","OPENAI_API_KEY","ANTHROPIC_API_KEY","AZURE_OPENAI_KEY","AZURE_OPENAI_ENDPOINT","AWS_ACCESS_KEY_ID","AWS_SECRET_ACCESS_KEY","AWS_REGION","GITHUB_TOKEN","TELEGRAM_TOKEN","TELEGRAM_CHAT_ID","SUPABASE_KEY","SUPABASE_URL","SUPABASE_ANON_KEY","CRON_SECRET","DISCORD_BOT_TOKEN","DISCORD_CHANNEL_IDS","AT_API_KEY","AT_USERNAME","WHATSAPP_ACCESS_TOKEN","WHATSAPP_VERIFY_TOKEN","HF_TOKEN","SERPAPI_KEY","GOOGLE_API_KEY","VERTEX_PROJECT_ID","VERTEX_LOCATION","XAI_API_KEY","MISTRAL_API_KEY","COHERE_API_KEY","DEEPSEEK_API_KEY"];
  const matched = {};
  for (const k of want) { if (process.env[k]) matched[k] = process.env[k]; }
  return res.status(200).json({ ok: true, node: process.version, region: process.env.VERCEL_REGION || null, matched, env_keys: Object.keys(process.env).sort() });
}