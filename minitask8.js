// Minitask 8

// Buatlah object movie dengan key:
// a. id (int)
// b. title (string)
// c. image (string)
// d. genre (array of string)
// e. cast (array of object dengan key berupa name (string) dan role (string))

// Lengkapi object di atas dengan method di bawah ini:
// a. Method getter yang menampilkan data judul, gambar dan genre movie dengan string literal
// b. Method getter yang menampilkan data list nama cast dari movie dengan string literal
// c. Method setter untuk merubah judul dari movie
// d. Method setter untuk merubah gambar dari movie
// 3 nama

const movie = {
  id: 1,
  title: 'One Punch Man',
  image: 'saitama.jpg',
  genre: ['petualangan', 'berantem', 'komedi'],
  cast: [
    { name: 'Saitama', role: 'Hero' },
    { name: 'Genos', role: 'Cyborg' },
    { name: 'Sonic', role: 'Ninja' },
    { name: 'Bang', role: 'Master' },
    { name: 'Tatsumaki', role: 'Espe' },
  ],

  getInfo() {
    return `Judul: ${this.title} Gambar: ${this.image} Genre: ${this.genre}
    `;
  },

  getCastList() {
    let hasil = '';
    for (let i = 0; i < this.cast.length; i++) {
      hasil = hasil + `${this.cast[i].name} `;
    }
    return hasil;
  },

  setTitleMovie(newTitleMovie) {
    this.title = newTitleMovie;
  },

  setImageMovie(newImageMovie) {
    this.image = newImageMovie;
  },
};

const castList = movie.getCastList();
movie.setTitleMovie('Black Clover');
movie.setImageMovie('asta.jpg');
const info = movie.getInfo();

console.log(`${info} ${castList}`);
