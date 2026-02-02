require('dotenv').config();
const { Client, GatewayIntentBits, PermissionsBitField } = require('discord.js');
const config = require('./config.json');
const textPayload = require('./payloads/text');
const buttonPayload = require('./payloads/but');

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

const IS_COMPONENTS_V2 = 32768;

client.on('messageCreate', async (message) => {
    if (!message.content.startsWith(config.prefix) || message.author.bot) return;

    if (message.content.startsWith(config.prefix + 'payment')) {
        // Cek admin
        if (!message.member.permissions.has(PermissionsBitField.Flags.Administrator)) return;

        try {
            await message.channel.send({
                flags: [IS_COMPONENTS_V2],
                components: [
                    textPayload,   // Payload 1 (Text & Image)
                    buttonPayload  // Payload 2 (Buttons)
                ]
            });
        } catch (err) {
            console.error("Gagal kirim: ", err);
        }
    }
});

client.on('interactionCreate', async (interaction) => {
    if (!interaction.isButton()) return;

    const baseResponse = { flags: [IS_COMPONENTS_V2], ephemeral: true };

    if (interaction.customId === 'pay_qris') {
        await interaction.reply({
            ...baseResponse,
            components: [{
                type: 17,
                components: [
                    { type: 10, content: "## Scan QRIS Berikut" },
                    { type: 12, items: [{ media: { url: config.qris_image } }] }
                ]
            }]
        });
    }

    if (interaction.customId === 'pay_dana') {
        await interaction.reply({
            ...baseResponse,
            components: [{
                type: 17,
                components: [
                    { type: 10, content: `## Pembayaran DANA\n\n**Nomor:** \`${config.dana_number}\`\n**Atas Nama:** ${config.dana_name}` }
                ]
            }]
        });
    }
});

client.login(process.env.DISCORD_TOKEN);