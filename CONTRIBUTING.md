# Como contribuir

Obrigado pelo interesse! Este é um projeto de estudo, então sugestões e correções são bem-vindas.

## Rodando localmente

```bash
npm install
python -m http.server 5510   # depois abra http://localhost:5510
```

## Antes de abrir um Pull Request

1. Crie uma branch a partir da `main`.
2. Rode `npm run check`: o CI roda os mesmos passos.
3. Escreva commits curtos no formato `tipo: descrição` (`feat`, `fix`, `docs`, `chore`, `test`, `style`, `ci`).
4. Inclua teste para o que mudou, quando houver comportamento novo.

## Regras importantes

- O site é estático e deve continuar **sem framework e sem etapa de build**.
- Mantenha a acessibilidade: textos alternativos, foco visível, contraste mínimo de 4,5:1 e respeito a "reduzir movimento".
- Prints de projetos usam apenas **dados fictícios**.
- Foto, textos e identidade visual são do autor e não entram na licença MIT (veja o `LICENSE`).
