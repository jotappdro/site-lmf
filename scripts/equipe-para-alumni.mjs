// Cadastra no Alumni quem está na Equipe e ainda não está lá. Nunca apaga nem renomeia ninguém.
// Roda sozinho no GitHub sempre que a Equipe muda (.github/workflows/alumni.yml).
import fs from 'node:fs';

const ler = (pasta) =>
  fs
    .readdirSync(pasta)
    .filter((arquivo) => arquivo.endsWith('.json'))
    .map((arquivo) => ({ arquivo, ...JSON.parse(fs.readFileSync(`${pasta}/${arquivo}`, 'utf8')) }));
const chave = (texto) => (texto ?? '').trim().toLowerCase().replace(/\/+$/, '');
const slug = (texto) =>
  texto
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'pessoa';
const salvar = (arquivo, pessoa) =>
  fs.writeFileSync(`${destino}/${arquivo}`, JSON.stringify(pessoa, null, 2) + '\n');

const destino = 'src/content/alumni';
const alumni = ler(destino);

for (const { nome, linkedin } of ler('src/content/equipe')) {
  if (!nome) continue;
  const igual = alumni.find(
    (p) => chave(p.nome) === chave(nome) || (chave(linkedin) && chave(p.linkedin) === chave(linkedin))
  );
  if (igual) {
    // Completa o LinkedIn de quem foi cadastrado sem ele.
    if (!chave(igual.linkedin) && chave(linkedin)) {
      igual.linkedin = linkedin;
      salvar(igual.arquivo, { nome: igual.nome, linkedin });
    }
    continue;
  }
  let arquivo = `${slug(nome)}.json`;
  for (let n = 2; fs.existsSync(`${destino}/${arquivo}`); n++) arquivo = `${slug(nome)}-${n}.json`;
  const pessoa = { nome, ...(linkedin ? { linkedin } : {}) };
  salvar(arquivo, pessoa);
  alumni.push({ arquivo, ...pessoa });
  console.log(`Alumni: ${nome}`);
}
