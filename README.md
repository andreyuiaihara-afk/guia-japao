# Guia do Japão

Guia de viagem por GPS que narra em português os lugares por onde você passa.

**Abrir no celular:** https://andreyuiaihara-afk.github.io/guia-japao/

## Como funciona

- Abra o link no Safari do iPhone e toque em **Iniciar passeio**.
- O app acompanha o GPS. Ao chegar perto de um lugar do roteiro, lê o texto em voz alta (nos AirPods, se estiverem conectados).
- Fora do roteiro, pode narrar outros lugares próximos a partir de artigos da Wikipédia em português (precisa de internet).
- Narração **adulto** ou **crianças**, escolhida nas Configurações do guia, em cada celular.
- **Modo teste** nas Configurações do guia: finge que você está num lugar do roteiro, para testar em casa.
- A tela precisa ficar acesa com a página aberta (limitação de apps web no iPhone).

## Arquivos

| Arquivo | O que é |
|---|---|
| `lugares.js` | Lugares do roteiro e seus textos. É aqui que entram lugares novos. |
| `app.js` | GPS, fila de narração, voz e Wikipédia. |
| `index.html`, `estilo.css` | A tela. |
| `sw.js`, `manifest.webmanifest`, `icones/` | Funcionar como app na tela inicial e abrir com internet fraca. |

Os textos iniciais cobrem pontos clássicos de Tóquio, Quioto, Nara, Osaka, Hiroshima e Miyajima e serão ajustados ao roteiro da viagem.
