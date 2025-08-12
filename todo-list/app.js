import inquirer from "inquirer";
import { TodoList } from "./todoModule.js";

const todoList = new TodoList();

async function menu() {
    const { pilihan } = await inquirer.prompt([
        {
            type: "list",
            name: "pilihan",
            message: "Pilih aksi:",
            choices: [
                "Tambah Tugas",
                "Lihat Semua Tugas",
                "Tandai Tugas Selesai",
                "Keluar"
            ]
        }
    ]);

    if (pilihan === "Tambah Tugas") {
        const { tugas } = await inquirer.prompt([
            {
                type: "input",
                name: "tugas",
                message: "Masukkan nama tugas:"
            }
        ]);
        todoList.tambahTugas(tugas);
        menu();

    } else if (pilihan === "Lihat Semua Tugas") {
        todoList.tampilkan();
        menu();

    } else if (pilihan === "Tandai Tugas Selesai") {
        if (todoList.list.length === 0) {
            console.log("Tidak ada tugas untuk ditandai.");
            return menu();
        }

        const { id } = await inquirer.prompt([
            {
                type: "number",
                name: "id",
                message: "Masukkan ID tugas yang selesai:"
            }
        ]);
        todoList.tandaiSelesai(id);
        menu();

    } else if (pilihan === "Keluar") {
        console.log("Terima kasih! 👋");
        process.exit();
    }
}

menu();
