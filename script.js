function tambahTugas() {
    // ambil input
    let tugas = document.getElementById("inputTugas").value;

    // jika kosong = stop
    if (tugas === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    // buat elemen li
    let li = document.createElement("li");
    li.innerText = tugas;

    // tombol hapus
    let btnHapus = document.createElement("button");
    btnHapus.innerText = "×";
    btnHapus.style.marginLeft = "10px";
    btnHapus.onclick = function () {
        li.remove();
    }

    // masukkan tombol ke li
    li.appendChild(btnHapus);

    // masukkan li ke ul
    document.getElementById("daftarTugas").appendChild(li);

    // kosongkan input
    document.getElementById("inputTugas").value = "";
}
