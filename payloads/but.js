module.exports = {
    type: 17, // Container 2 (Terpisah)
    components: [
        {
            type: 1, // Action Row
            components: [
                {
                    type: 2,
                    custom_id: "pay_qris",
                    label: "QRIS",
                    style: 1,
                    emoji: { name: "🔓" }
                },
                {
                    type: 2,
                    custom_id: "pay_dana",
                    label: "DANA",
                    style: 1,
                    emoji: { name: "🔓" }
                }
            ]
        }
    ]
};