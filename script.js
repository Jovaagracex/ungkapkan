function yesClick() {
    document.body.innerHTML = `
        <div style="
            height:100vh;
            display:flex;
            flex-direction:column;
            align-items:center;
            justify-content:center;
            background: linear-gradient(135deg, #ff758c, #ff7eb3);
            color:white;
            text-align:center;
            font-family:Poppins;
            animation: fadeIn 1.5s ease;
        ">
            <h1>Aku Bahagia 🥺🤍</h1>
            <p>Terima kasih sudah mau menerima perasaanku.</p>
        </div>
    `;
}

function noClick() {
    alert("Tidak apa-apa, terima kasih sudah jujur 🤍");
}