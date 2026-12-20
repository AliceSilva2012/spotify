document.addEventListener('DOMContentLoaded', () => {
  const audioInvisivel = new Audio();
  let faixaIdAtual = null;
  let musicaAtualInfo = null;
  let playlistAtivaId = 'liked';

  const artistsData = [
    { name: 'Dua Lipa', image: './img/dualipa.jpeg' },
    { name: 'Grupo Revelação', image: './img/revelacao.png' },
    { name: 'Thalles Roberto', image: './img/thalles.jpeg' },
    { name: 'Seu Jorge', image: './img/seujorge.jpeg' },
    { name: 'Jorge & Mateus', image: './img/jorgeemateus.jpeg' }
  ];

  const albumsData = [
    { name: 'Chess', artist: 'Joyful', image: './img/chess.jpeg' },
    { name: 'Dont You Worry Bout A Thing', artist: 'Tori Kelly', image: './img/sing.jpeg' },
    { name: 'Levitating', artist: 'Dua Lipa', image: './img/levitating.jpeg' },
    { name: 'Dont Start Now', artist: 'Dua Lipa', image: './img/start.jpeg' },
    { name: 'Shake It Off', artist: 'Nick Kroll & Reese Witherspoon', image: './img/sing.jpeg' },
    { name: 'Deixa Acontecer', artist: 'Grupo Revelação', image: './img/acontecer.png' },
    { name: 'Camisa 10', artist: 'Turma do Pagode', image: './img/camisa10.jpeg' },
    { name: 'O Show Tem Que Continuar', artist: 'Mundo Bita & Péricles', image: './img/show.png' },
    { name: 'Flor', artist: 'Jorge & Mateus', image: './img/flor.jpeg' },
    { name: 'Galileu', artist: 'Fernandinho', image: './img/galileu.png' },
    { name: 'Arde Outra Vez', artist: 'Thalles Roberto', image: './img/arde.png' },
    { name: 'Eu Sou Blindado', artist: 'Thalles Roberto', image: './img/blindado.png' },
    { name: 'Não Pare', artist: 'Midian Lima', image: './img/naopare.png' },
    { name: 'IMPERFEITO', artist: 'Seven Plus, Rayssa Andreoli', image: './img/imperfeito.png' },
    { name: 'Me Leva Pra Casa', artist: 'Israel Subirá', image: './img/meleva.png' },
    { name: 'Genius', artist: 'LSD (Sia, Diplo, Labrinth)', image: './img/genius.png' },
    { name: 'Can\'t Take My Eyes Off You', artist: 'Frankie Valli', image: './img/canttake.png' },
    { name: 'I\'m Still Standing', artist: 'Taron Egerton', image: './img/sing.jpeg' },
    { name: 'Clareou', artist: 'Xande de Pilares', image: './img/clareou.png' },
    { name: 'UP!', artist: 'Forrest Frank, Connor Price', image: './img/up.png' },
    { name: '1000 Graus', artist: 'Renascer Praise', image: './img/1000graus.png' },
    { name: 'Mr. Blue Sky', artist: 'Electric Light Orchestra', image: './img/mrblue.png' },
    { name: 'Sweet Child O\' Mine', artist: 'Guns N\' Roses', image: './img/sweetchild.png' },
    { name: 'Só Depois', artist: 'Grupo Revelação', image: './img/sodepois.png' },
    { name: 'Burguesinha', artist: 'Seu Jorge', image: './img/burguesinha.png' },
    { name: 'Gone, Gone, Gone', artist: 'Phillip Phillips', image: './img/gone.png' },
    { name: 'The Avengers Theme', artist: 'Alan Silvestri', image: './img/avengers.png' },
    { name: 'Come and Get Your Love', artist: 'Redbone', image: './img/redbone.png' },
    { name: 'September', artist: 'Earth, Wind & Fire', image: './img/september.png' },
    { name: 'Sunflower', artist: 'Post Malone & Swae Lee', image: './img/sunflower.png' },
    { name: 'I Will Survive', artist: 'Demi Lovato', image: './img/survive.png' },
    { name: 'Her (feat. Annika Wells & Kaden Hawke)', artist: 'JVKE, Kaden Hawke, Annika Wells', image: './img/her.png' },
    { name: 'Everybody Wants to Rule the World', artist: 'Tears for Fears', image: './img/everybody.png' },
    { name: 'Monsters, Inc.', artist: 'Rabdy Newman', image: './img/monsters.png' },
    { name: 'Snowman', artist: 'Sia', image: './img/snowman.png' },
    { name: 'O Extraordinário', artist: 'Jotta A', image: './img/extraordinario.png' },
    { name: 'All I Want for Christmas Is You', artist: 'Mariah Carey', image: './img/christmas.png' },
    { name: 'Jingle Bell Rock', artist: 'Bobby Helms', image: './img/jingle.png' },
    { name: 'É Tudo Sobre Você', artist: 'MORADA', image: './img/etudosobrevoce.png' },
    { name: 'Dusty Bibles', artist: 'Josiah Queen', image: './img/dustybibles.png' },
    { name: 'Love Me Not (feat. Rex Orange County)', artist: 'Ravyn Lenae', image: './img/lovemenot.png' },
    { name: 'Double Life', artist: 'Pharrell Williams', image: './img/doublelife.png' },
    { name: 'Tá Escrito', artist: 'Grupo Revelação', image: './img/taescrito.png' },
    { name: 'Last Christmas', artist: 'Wham!', image: './img/lastchristmas.png' },
    { name: 'From the Start', artist: 'Good Kid', image: './img/fromthestart.png' },
    { name: 'This Is What Falling in Love Feels Like', artist: 'JVKE, Kitssui Akira, DJarceo', image: './img/fallinginlove.png' },
    { name: 'Never Gonna Give You Up', artist: 'Rick Astley', image: './img/nevergonna.png' },
    { name: 'Titanium (feat. Sia)', artist: 'David Guetta', image: './img/titanium.png' },
    { name: 'Hey Brother', artist: 'Avicii', image: './img/heybrother.png' }
  ];

  // ELEMENTOS DO DOM
  const artistsGrid = document.querySelector('.artists-grid');
  const albumsGrid = document.querySelector('.albums-grid');
  const barraPesquisa = document.querySelector('.search-bar input');
  const albumsSectionTitle = document.getElementById('albumsSectionTitle');
  const resetSearchLink = document.getElementById('resetSearchLink');
  const homeBtn = document.getElementById('homeBtn');
  const logoBtn = document.getElementById('logoBtn');

  // PERFIL
  const headerAvatar = document.getElementById('headerAvatar');
  const headerName = document.getElementById('headerName');
  const openProfileBtn = document.getElementById('openProfileBtn');
  const openProfileFooterBtn = document.getElementById('openProfileFooterBtn');
  const profileModal = document.getElementById('profileModal');
  const closeProfileModal = document.getElementById('closeProfileModal');
  const profileNameInput = document.getElementById('profileNameInput');
  const emojiGrid = document.getElementById('emojiGrid');
  const saveProfileBtn = document.getElementById('saveProfileBtn');

  // PLAYLIST
  const likedSongsItem = document.getElementById('likedSongsItem');
  const likedCountText = document.getElementById('likedCountText');
  const mobileLikedBtn = document.getElementById('mobileLikedBtn');
  const mobileLikedCount = document.getElementById('mobileLikedCount');
  const customPlaylistsList = document.getElementById('customPlaylistsList');
  const createPlaylistBtn = document.getElementById('createPlaylistBtn');
  const cardCreatePlaylistBtn = document.getElementById('cardCreatePlaylistBtn');
  const createPlaylistModal = document.getElementById('createPlaylistModal');
  const closePlaylistModal = document.getElementById('closePlaylistModal');
  const newPlaylistNameInput = document.getElementById('newPlaylistName');
  const confirmCreatePlaylistBtn = document.getElementById('confirmCreatePlaylistBtn');

  const homeSections = document.getElementById('homeSections');
  const playlistViewSection = document.getElementById('playlistViewSection');
  const playlistBannerIcon = document.getElementById('playlistBannerIcon');
  const playlistBannerTitle = document.getElementById('playlistBannerTitle');
  const playlistBannerOwner = document.getElementById('playlistBannerOwner');
  const playlistTracksGrid = document.getElementById('playlistTracksGrid');
  const backToHomeBtn = document.getElementById('backToHomeBtn');

  const nowPlayingTitle = document.getElementById('nowPlayingTitle');
  const nowPlayingSubtitle = document.getElementById('nowPlayingSubtitle');

  // ESTADO SALVO NO LOCALSTORAGE
  let perfilUsuario = JSON.parse(localStorage.getItem('spotify_perfil')) || {
    nome: 'Visitante',
    avatar: '🎧'
  };

  let musicasCurtidas = JSON.parse(localStorage.getItem('spotify_curtidas')) || [];
  let playlistsExtras = JSON.parse(localStorage.getItem('spotify_playlists')) || [];

  function gerarIdMusica(musica) {
    return `${musica.name}-${musica.artist}`.toLowerCase().trim();
  }

  function salvarDados() { //salva os dados no localStorage (JSON).
    localStorage.setItem('spotify_perfil', JSON.stringify(perfilUsuario));
    localStorage.setItem('spotify_curtidas', JSON.stringify(musicasCurtidas));
    localStorage.setItem('spotify_playlists', JSON.stringify(playlistsExtras));
  }

  // ATUALIZAÇÃO DO PERFIL
  function atualizarInterfacePerfil() {
    headerAvatar.textContent = perfilUsuario.avatar;
    headerName.textContent = perfilUsuario.nome;
    if (!playlistViewSection.classList.contains('hidden')) {
      atualizarCabecalhoPlaylist();
    }
  }

  function abrirModalPerfil() {
    profileNameInput.value = perfilUsuario.nome;
    document.querySelectorAll('.emoji-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.emoji === perfilUsuario.avatar);
    });
    profileModal.classList.remove('hidden');
  }

  emojiGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.emoji-option');
    if (!btn) return;
    document.querySelectorAll('.emoji-option').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });

  saveProfileBtn.addEventListener('click', () => {
    const novoNome = profileNameInput.value.trim() || 'Ouvinte';
    const emojiSelecionado = document.querySelector('.emoji-option.active');
    perfilUsuario.nome = novoNome;
    if (emojiSelecionado) {
      perfilUsuario.avatar = emojiSelecionado.dataset.emoji;
    }
    salvarDados();
    atualizarInterfacePerfil();
    profileModal.classList.add('hidden');
  });

  openProfileBtn.addEventListener('click', abrirModalPerfil);
  openProfileFooterBtn.addEventListener('click', abrirModalPerfil);
  closeProfileModal.addEventListener('click', () => profileModal.classList.add('hidden'));

  // CONTROLE DE ÁUDIO COM PAUSE E CONTINUAÇÃO
  function atualizarEstadoVisualCards() {
  document.querySelectorAll('.album-card').forEach(card => {
    const id = card.dataset.trackId;
    const playBtn = card.querySelector('.card-play-btn');
    if (!playBtn) return;

    if (id === faixaIdAtual) {
      if (!audioInvisivel.paused) {
        card.classList.add('is-playing'); //continua (estado atual)
        card.classList.remove('is-paused'); //pausa (estado atual)
        playBtn.innerHTML = '<span class="iconify" data-icon="mdi:pause"></span>';
        playBtn.title = 'Pausar'; //acao
      } else {
        card.classList.remove('is-playing');
        card.classList.add('is-paused');
        playBtn.innerHTML = '<span class="iconify" data-icon="mdi:play"></span>';
        playBtn.title = 'Continuar'; //acao
      }
    } else {
      card.classList.remove('is-playing', 'is-paused');
      playBtn.innerHTML = '<span class="iconify" data-icon="mdi:play"></span>';
      playBtn.title = 'Tocar prévia';
    }
  });
}

  async function alternarReproducaoMusica(musicaObj) {
    const id = gerarIdMusica(musicaObj);

    // Se já é a música carregada, apenas pausa ou continua de onde parou
    if (faixaIdAtual === id && audioInvisivel.src) {
      if (audioInvisivel.paused) {
        audioInvisivel.play();
        nowPlayingTitle.textContent = `Tocando agora: ${musicaObj.name}`;
        nowPlayingSubtitle.textContent = musicaObj.artist;
      } else {
        audioInvisivel.pause();
        nowPlayingTitle.textContent = `Pausado: ${musicaObj.name}`;
        nowPlayingSubtitle.textContent = `${musicaObj.artist} (clique para continuar)`;
      }
      atualizarEstadoVisualCards();
      return;
    }

    if (musicaObj.previewUrl) {
      faixaIdAtual = id;
      musicaAtualInfo = musicaObj;
      audioInvisivel.src = musicaObj.previewUrl;
      audioInvisivel.play();
      nowPlayingTitle.textContent = `Tocando agora: ${musicaObj.name}`;
      nowPlayingSubtitle.textContent = musicaObj.artist;
      atualizarEstadoVisualCards();
      return;
    }

    // Caso contrário, busca a prévia na API do iTunes
    const termoBusca = `${musicaObj.name} ${musicaObj.artist}`;
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(termoBusca)}&entity=song&limit=1`;

    try {
      nowPlayingTitle.textContent = 'Carregando prévia...';
      nowPlayingSubtitle.textContent = `${musicaObj.name} - ${musicaObj.artist}`;

      const resposta = await fetch(url);
      const dados = await resposta.json();

      if (dados.results && dados.results.length > 0 && dados.results[0].previewUrl) {
        musicaObj.previewUrl = dados.results[0].previewUrl;
        faixaIdAtual = id;
        musicaAtualInfo = musicaObj;
        audioInvisivel.src = musicaObj.previewUrl;
        audioInvisivel.play();
        nowPlayingTitle.textContent = `Tocando agora: ${musicaObj.name}`;
        nowPlayingSubtitle.textContent = musicaObj.artist;
        atualizarEstadoVisualCards();
      } else {
        nowPlayingTitle.textContent = 'Prévia indisponível';
        nowPlayingSubtitle.textContent = `Não encontramos trecho de áudio para "${musicaObj.name}".`;
      }
    } catch (erro) {
      console.error('Erro ao buscar áudio no iTunes:', erro);
    }
  }

  audioInvisivel.addEventListener('ended', () => {
    atualizarEstadoVisualCards();
    if (musicaAtualInfo) {
      nowPlayingTitle.textContent = `Prévia encerrada: ${musicaAtualInfo.name}`;
      nowPlayingSubtitle.textContent = 'Clique novamente no card para ouvir de novo.';
    }
  });

  function musicaEstaCurtida(musicaObj) {
    const id = gerarIdMusica(musicaObj);
    return musicasCurtidas.some(item => gerarIdMusica(item) === id);
  }

  function alternarCurtida(musicaObj) {
    const id = gerarIdMusica(musicaObj);
    const indice = musicasCurtidas.findIndex(item => gerarIdMusica(item) === id);

    if (indice >= 0) {
      musicasCurtidas.splice(indice, 1);
    } else {
      musicasCurtidas.unshift({
        name: musicaObj.name,
        artist: musicaObj.artist,
        image: musicaObj.image,
        previewUrl: musicaObj.previewUrl || null
      });
    }

    salvarDados();
    atualizarContadoresSidebar();
    sincronizarBotoesCoracao();

    if (!playlistViewSection.classList.contains('hidden')) {
      renderizarTelaPlaylist();
    }
  }

  function sincronizarBotoesCoracao() {
    document.querySelectorAll('.album-card').forEach(card => {
      const id = card.dataset.trackId;
      const likeBtn = card.querySelector('.card-like-btn');
      if (!likeBtn) return;
      const curtida = musicasCurtidas.some(item => gerarIdMusica(item) === id);
      likeBtn.textContent = curtida ? '❤️' : '🤍';
      likeBtn.classList.toggle('liked', curtida);
      likeBtn.title = curtida ? 'Remover das curtidas' : 'Salvar em Músicas Curtidas';
    });
  }

  function atualizarContadoresSidebar() {
    const total = musicasCurtidas.length;
    likedCountText.textContent = `${total} ${total === 1 ? 'música' : 'músicas'}`;
    mobileLikedCount.textContent = total;
  }

  function renderizarListaPlaylistsSidebar() {
    customPlaylistsList.innerHTML = '';
    playlistsExtras.forEach(pl => {
      const item = document.createElement('div');
      item.className = 'playlist-item';
      item.dataset.playlistId = pl.id;
      item.innerHTML = `
        <div class="playlist-cover">🎶</div>
        <div class="playlist-info">
          <h4>${pl.name}</h4>
          <p>Playlist • ${perfilUsuario.nome}</p>
        </div>
      `;
      item.addEventListener('click', () => {
        playlistAtivaId = pl.id;
        abrirTelaPlaylist();
      });
      customPlaylistsList.appendChild(item);
    });
  }

  function atualizarCabecalhoPlaylist() {
    if (playlistAtivaId === 'liked') {
      playlistBannerIcon.textContent = '❤️';
      playlistBannerTitle.textContent = 'Músicas Curtidas';
      playlistBannerOwner.textContent = `${perfilUsuario.avatar} ${perfilUsuario.nome} • ${musicasCurtidas.length} ${musicasCurtidas.length === 1 ? 'música' : 'músicas'}`;
    } else {
      const pl = playlistsExtras.find(p => p.id === playlistAtivaId);
      if (pl) {
        playlistBannerIcon.textContent = '🎶';
        playlistBannerTitle.textContent = pl.name;
        playlistBannerOwner.textContent = `${perfilUsuario.avatar} ${perfilUsuario.nome} • Baseada nas suas curtidas`;
      }
    }
  }

  function renderizarTelaPlaylist() {
    atualizarCabecalhoPlaylist();
    playlistTracksGrid.innerHTML = '';

    if (musicasCurtidas.length === 0) {
      playlistTracksGrid.innerHTML = `
        <p style="color: #b3b3b3; grid-column: 1 / -1;">
          Você ainda não salvou nenhuma música. Clique no coração 🤍 em qualquer card para montar sua playlist!
        </p>
      `;
      return;
    }

    musicasCurtidas.forEach(musica => {
      const card = criarCardMusica(musica);
      playlistTracksGrid.appendChild(card);
    });
    atualizarEstadoVisualCards();
  }

  function abrirTelaPlaylist() {
    homeSections.classList.add('hidden');
    playlistViewSection.classList.remove('hidden');
    renderizarTelaPlaylist();
  }

  function voltarParaInicio() {
    playlistViewSection.classList.add('hidden');
    homeSections.classList.remove('hidden');
    sincronizarBotoesCoracao();
    atualizarEstadoVisualCards();
  }

  likedSongsItem.addEventListener('click', () => {
    playlistAtivaId = 'liked';
    abrirTelaPlaylist();
  });

  mobileLikedBtn.addEventListener('click', () => {
    playlistAtivaId = 'liked';
    abrirTelaPlaylist();
  });

  backToHomeBtn.addEventListener('click', voltarParaInicio);
  homeBtn.addEventListener('click', () => {
    if (barraPesquisa) barraPesquisa.value = '';
    albumsSectionTitle.textContent = 'Músicas em alta';
    renderizarAlbunsLocais(albumsData);
    voltarParaInicio();
  });
  logoBtn.addEventListener('click', () => homeBtn.click());

  // CRIAR NOVA PLAYLIST PERSONALIZADA
  function abrirModalNovaPlaylist() {
    newPlaylistNameInput.value = '';
    createPlaylistModal.classList.remove('hidden');
    newPlaylistNameInput.focus();
  }

  createPlaylistBtn.addEventListener('click', abrirModalNovaPlaylist);
  cardCreatePlaylistBtn.addEventListener('click', abrirModalNovaPlaylist);
  closePlaylistModal.addEventListener('click', () => createPlaylistModal.classList.add('hidden'));

  confirmCreatePlaylistBtn.addEventListener('click', () => {
    const nome = newPlaylistNameInput.value.trim();
    if (!nome) return;
    const novaPl = {
      id: 'pl-' + Date.now(),
      name: nome
    };
    playlistsExtras.push(novaPl);
    salvarDados();
    renderizarListaPlaylistsSidebar();
    createPlaylistModal.classList.add('hidden');
  });

  // CRIAÇÃO PADRÃO DE CARDS DE MÚSICA
  function criarCardMusica(musicaObj) {
    const albumCard = document.createElement('div');
    albumCard.classList.add('album-card');
    albumCard.dataset.trackId = gerarIdMusica(musicaObj);

    const curtida = musicaEstaCurtida(musicaObj);

    albumCard.innerHTML = `
      <div class="card-cover-wrapper">
        <img src="${musicaObj.image}" alt="${musicaObj.name}" onerror="this.src='https://via.placeholder.com/300?text=Capa'">
        <button type="button" class="card-like-btn ${curtida ? 'liked' : ''}" title="${curtida ? 'Remover das curtidas' : 'Salvar em Músicas Curtidas'}">
          ${curtida ? '❤️' : '🤍'}
        </button>
        <button type="button" class="card-play-btn" title="Tocar prévia">▶</button>
      </div>
      <h3>${musicaObj.name}</h3>
      <p>${musicaObj.artist}</p>
    `;

    const likeBtn = albumCard.querySelector('.card-like-btn');
    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      alternarCurtida(musicaObj);
    });

    albumCard.addEventListener('click', () => {
      alternarReproducaoMusica(musicaObj);
    });

    return albumCard;
  }

  function renderizarArtistas(artistas) {
    if (!artistsGrid) return;
    artistsGrid.innerHTML = '';

    artistas.forEach(artist => {
      const artistCard = document.createElement('div');
      artistCard.classList.add('artist-card');

      artistCard.innerHTML = `
        <img src="${artist.image}" alt="${artist.name}" onerror="this.src='https://via.placeholder.com/300?text=Artista'">
        <h3>${artist.name}</h3>
        <p>Artista</p>
      `;

      artistCard.addEventListener('click', () => {
        voltarParaInicio();
        if (barraPesquisa) barraPesquisa.value = artist.name;
        buscarMusica(artist.name);
      });

      artistsGrid.appendChild(artistCard);
    });
  }

  function renderizarAlbunsLocais(albuns) {
    if (!albumsGrid) return;
    albumsGrid.innerHTML = '';

    albuns.forEach(album => {
      const card = criarCardMusica({
        name: album.name,
        artist: album.artist,
        image: album.image
      });
      albumsGrid.appendChild(card);
    });

    atualizarEstadoVisualCards();
  }

  async function buscarMusica(termoDigitado) {
    voltarParaInicio();

    if (!termoDigitado.trim()) {
      albumsSectionTitle.textContent = 'Músicas em alta';
      renderizarAlbunsLocais(albumsData);
      return;
    }

    albumsSectionTitle.textContent = `Resultados para "${termoDigitado}"`;
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(termoDigitado)}&entity=song&limit=12`;

    try {
      const resposta = await fetch(url);
      const dados = await resposta.json();

      if (!albumsGrid) return;
      albumsGrid.innerHTML = '';

      if (!dados.results || dados.results.length === 0) {
        albumsGrid.innerHTML = '<p style="color: #b3b3b3;">Nenhuma música encontrada.</p>';
        return;
      }

      dados.results.forEach(musica => {
        const capaAltaRes = musica.artworkUrl100.replace('100x100bb', '600x600bb');
        const card = criarCardMusica({
          name: musica.trackName,
          artist: musica.artistName,
          image: capaAltaRes,
          previewUrl: musica.previewUrl
        });
        albumsGrid.appendChild(card);
      });

      atualizarEstadoVisualCards();
    } catch (erro) {
      console.error('Erro na requisição da API:', erro);
    }
  }

  if (resetSearchLink) {
    resetSearchLink.addEventListener('click', (e) => {
      e.preventDefault();
      if (barraPesquisa) barraPesquisa.value = '';
      albumsSectionTitle.textContent = 'Músicas em alta';
      renderizarAlbunsLocais(albumsData);
    });
  }

  // BARRA DE PESQUISA
  if (barraPesquisa) {
    barraPesquisa.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        buscarMusica(barraPesquisa.value);
      }
    });

    let tempoDigitacao;
    barraPesquisa.addEventListener('input', () => {
      clearTimeout(tempoDigitacao);
      tempoDigitacao = setTimeout(() => {
        buscarMusica(barraPesquisa.value);
      }, 500);
    });
  }

  atualizarInterfacePerfil();
  atualizarContadoresSidebar();
  renderizarListaPlaylistsSidebar();
  renderizarArtistas(artistsData);
  renderizarAlbunsLocais(albumsData);
});
