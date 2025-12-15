// ⚠️ PUT YOUR CLASH ROYALE API TOKEN HERE
const API_TOKEN = "PASTE_YOUR_TOKEN_HERE";

const headers = {
  "Authorization": `Bearer ${API_TOKEN}`
};

async function loadClan() {
  const tagInput = document.getElementById("clanTag").value.trim();
  if (!tagInput) return alert("Enter a clan tag");

  const tag = encodeURIComponent(tagInput.replace("#", "#"));

  try {
    const res = await fetch(
      `https://api.clashroyale.com/v1/clans/${tag}`,
      { headers }
    );

    if (!res.ok) throw new Error("Clan not found");

    const clan = await res.json();
    renderClan(clan);
  } catch (err) {
    alert(err.message);
  }
}

function renderClan(clan) {
  document.getElementById("clanInfo").innerHTML = `
    <h2>${clan.name}</h2>
    <p>Trophies: ${clan.clanScore}</p>
    <p>Members: ${clan.members}/50</p>
  `;

  const tbody = document.querySelector("#membersTable tbody");
  tbody.innerHTML = "";

  clan.memberList.forEach(m => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${m.name}</td>
      <td>${m.trophies}</td>
      <td>${m.role}</td>
      <td>${m.donations}</td>
    `;
    tbody.appendChild(row);
  });
}
