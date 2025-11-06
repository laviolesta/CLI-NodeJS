const taskLib = require('./tasks')
const argv = process.argv
const cmd = argv[2]
const args = argv.slice(3)

function printHelp() {
  console.log('Perintah:')
  console.log('  add "Teks tugas"   Tambah tugas baru')
  console.log('  list                Lihat daftar tugas')
  console.log('  done <id>           Tandai tugas selesai')
  console.log('  remove <id>         Hapus tugas')
}

function parseId(val) {
  const n = Number(val)
  if (!Number.isInteger(n) || n <= 0) {
    console.error('ID harus angka bulat positif')
    process.exit(1)
  }
  return n
}

if (!cmd) {
  printHelp()
  process.exit(0)
}

if (cmd === 'add') {
  const text = args.join(' ').trim()
  if (!text) {
    console.log('Gunakan: node index.js add "Teks tugas"')
    process.exit(0)
  }
  taskLib.addTask(text)
    .then(t => console.log(`[+] Task added: "${t.text}" (ID: ${t.id})`))
    .catch(err => console.error(err.message))
  return
}

if (cmd === 'list') {
  taskLib.listTasks()
    .then(list => {
      if (!list.length) return console.log('Daftar tugas kosong')
      console.log('DAFTAR TUGAS')
      list.forEach(t => {
        const status = t.completed ? '(Selesai)' : ''
        console.log(`[${t.id}] ${t.text} ${status}`)
      })
    })
    .catch(err => console.error(err.message))
  return
}

if (cmd === 'done') {
  const id = parseId(args[0])
  taskLib.markDone(id)
    .then(t => console.log(`[✓] Tugas ditandai selesai: "${t.text}"`))
    .catch(err => console.error(err.message))
  return
}

if (cmd === 'remove') {
  const id = parseId(args[0])
  taskLib.removeTask(id)
    .then(() => console.log(`[-] Tugas dengan ID ${id} telah dihapus.`))
    .catch(err => console.error(err.message))
  return
}

printHelp()
