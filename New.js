// 1️⃣ Import discord.js
const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, ButtonStyle, Events, ChannelType, PermissionsBitField } = require('discord.js');

// 2️⃣ Create a new client
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });

// 3️⃣ Ready event
client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}!`);
});

// 4️⃣ Message command to send the Create Ticket button
client.on(Events.MessageCreate, async message => {
    if(message.content === "!setupTicket" && message.member.permissions.has(PermissionsBitField.Flags.Administrator)) {
        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('create_ticket')
                    .setLabel('Create Ticket')
                    .setStyle(ButtonStyle.Primary)
            );

        await message.channel.send({ content: "Click the button to create a ticket!", components: [row] });
    }
});

// 5️⃣ Handle button clicks
client.on(Events.InteractionCreate, async interaction => {
    if(!interaction.isButton()) return;

    if(interaction.customId === 'create_ticket') {
        const guild = interaction.guild;

        const channel = await guild.channels.create({
            name: `ticket-${interaction.user.username}`,
            type: ChannelType.GuildText,
            permissionOverwrites: [
                {
                    id: guild.roles.everyone,
                    deny: [PermissionsBitField.Flags.ViewChannel],
                },
                {
                    id: interaction.user.id,
                    allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages],
                }
            ]
        });

        const closeRow = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('close_ticket')
                    .setLabel('Close Ticket')
                    .setStyle(ButtonStyle.Danger)
            );

        await interaction.reply({ content: `Ticket created: ${channel}`, ephemeral: true });
        channel.send({ content: `Hello ${interaction.user}, staff will be with you shortly.`, components: [closeRow] });
    }

    if(interaction.customId === 'close_ticket') {
        await interaction.channel.delete();
    }
});

// 6️⃣ Login the bot
client.login('MTQ3MDYyOTg0NjAyNjY4NjYyMg.G1lZ6T.WZ2gaFD3WQPD5HCqBBVUDlic8ZvhhAD8iuWbR8'); // Replace with your bot token
