function saklar() {
  for (let i = 1; i <= 10; i++) {
    let toggle = document.getElementById(`default-toggle${i}`);
    let lampu = document.getElementById(`lampu${i}`);

    if (toggle.checked) {
      lampu.src = "assets/on.gif";
    } else {
      lampu.src = "assets/off.gif";
    }
  }
}

function saklarGrup(ruangan) {
  let toggleKeluarga = document.getElementById("grup-keluarga");
  let toggleMakan = document.getElementById("grup-makan");
  let toggleTidur = document.getElementById("grup-tidur");
  let toggleTamu = document.getElementById("grup-tamu");

  if (ruangan == 'keluarga') {
    for (let i = 1; i <= 3; i++) {
      document.getElementById(`default-toggle${i}`).checked = toggleKeluarga.checked;
    }
  }

  if (ruangan == 'makan') {
    document.getElementById("default-toggle4").checked = toggleMakan.checked;
  }

  if (ruangan == 'tidur') {
    for (let i = 5; i <= 6; i++) {
      document.getElementById(`default-toggle${i}`).checked = toggleTidur.checked;
    }
  }
  
  if (ruangan == 'tamu') {
    for (let i=7; i <= 10; i++) {
      document.getElementById(`default-toggle${i}`).checked = toggleTamu.checked;
    }
  }

  saklar();
  
}

