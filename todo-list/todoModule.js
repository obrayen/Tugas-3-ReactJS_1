export class Todo {
    constructor(id, tugas) {
        this.id = id;
        this.tugas = tugas;
        this.selesai = false;
    }
}

export class TodoList {
    constructor() {
        this.list = [];
    }

    tambahTugas(tugas) {
        const id = this.list.length + 1;
        const todo = new Todo(id, tugas);
        this.list.push(todo);
        console.log(`Tugas "${tugas}" ditambahkan.`);
    }

    tampilkan() {
        if (this.list.length === 0) {
            console.log("Tidak ada tugas.");
            return;
        }
        this.list.forEach(({ id, tugas, selesai }) => {
            console.log(`${id}. ${tugas} - ${selesai ? "✅ Selesai" : "❌ Belum selesai"}`);
        });
    }

    tandaiSelesai(id) {
        const todo = this.list.find(item => item.id === id);
        if (todo) {
            todo.selesai = true;
            console.log(`Tugas "${todo.tugas}" telah selesai.`);
        } else {
            console.log("ID tugas tidak ditemukan.");
        }
    }
}
