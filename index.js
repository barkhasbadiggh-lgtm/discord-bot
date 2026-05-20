require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');
const axios = require('axios');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const TOKEN = process.env.TOKEN;
const WEBHOOK_URL = process.env.WEBHOOK_URL;
const TARGET_USERS = process.env.USER_IDS.split(",");

client.on('clientReady', () => {
  console.log(`✅ Bot ажиллаж байна: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  const mentioned = message.mentions.users.some(user =>
    TARGET_USERS.includes(user.id)
  );

  if (!mentioned) return;

  console.log("✅ Mention илэрлээ!");

  try {
    await axios.post(WEBHOOK_URL, {
      time: new Date().toISOString(),
      user: message.author.tag,
      channel: message.channel.name,
      content: message.content.replace(/<@!?(\d+)>/g, '@USER')
    });

    console.log("✅ Sheet рүү илгээлээ");

  } catch (error) {
    console.error("❌ ERROR:", error.message);
  }
});

client.login(TOKEN);