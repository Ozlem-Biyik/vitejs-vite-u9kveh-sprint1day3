function lottery(isimler) {
  let kazananlar = [];

  kazananlar = kazananlar.concat(isimler.slice(0, 5));

  for (let i = 9; i < isimler.length && kazananlar.length < 11; i += 10) {
    kazananlar.push(isimler[i]);
  }
  while (kazananlar.length < 11) {
    let rastgele = Math.floor(Math.random() * isimler.length);
    kazananlar.push(isimler[rastgele]);
  }

  return kazananlar;
}

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = lottery;
