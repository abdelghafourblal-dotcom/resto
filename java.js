// ==================== DONNEES DU RESTAURANT ====================

let menuData = {
    entrees: [
        {
            id: 1,
            nom: "Salade César",
            description: "Salade fraîche avec poulet grillé, croutons et sauce césar maison",
            prix: 12.50,
            image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 2,
            nom: "Bruschetta Tomate",
            description: "Pain grillé à l'ail avec tomates fraîches, basilic et huile d'olive",
            prix: 8.90,
            image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 3,
            nom: "Soupe à l'oignon",
            description: "Soupe traditionnelle française gratinée au fromage",
            prix: 9.50,
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        }
    ],
    plats: [
        {
            id: 4,
            nom: "Steak Frites",
            description: "Steak de bœuf angus accompagné de frites maison",
            prix: 24.90,
            image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 5,
            nom: "Saumon Grillée",
            description: "Filet de saumon norvégien avec légumes de saison",
            prix: 22.50,
            image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 6,
            nom: "Pâtes Carbonara",
            description: "Pâtes fraîches avec sauce carbonara traditionnelle",
            prix: 16.90,
            image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 7,
            nom: "Poulet Rôti",
            description: "Poulet fermier rôti aux herbes de Provence",
            prix: 19.90,
            image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        }
    ],
    desserts: [
        {
            id: 8,
            nom: "Tiramisu",
            description: "Dessert italien au café et mascarpone",
            prix: 7.90,
            image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 9,
            nom: "Crème Brûlée",
            description: "Crème vanille caramélisée à la torche",
            prix: 8.50,
            image: "https://images.search.yahoo.com/images/view;_ylt=Awrjg8WpVlppwS4mcRaJzbkF;_ylu=c2VjA3NyBHNsawNpbWcEb2lkA2Q4YjhhZjA2NjJhYmI3MTRhNTRmMTg5Nzk4YTgzMzQ3BGdwb3MDNwRpdANiaW5n?back=https%3A%2F%2Fimages.search.yahoo.com%2Fsearch%2Fimages%3Fp%3DCr%25C3%25A8me%2BBr%25C3%25BBl%25C3%25A9e%26fr2%3Dpiv-web%26tab%3Dorganic%26ri%3D7&w=4592&h=3056&imgurl=img.food.com%2Ffood%2FCreme-Brulee%2B1.JPG&rurl=http%3A%2F%2Fwww.food.com%2Fhow-to%2Fmake-creme-brulee-90&size=4105KB&p=Cr%C3%A8me+Br%C3%BBl%C3%A9e&oid=d8b8af0662abb714a54f189798a83347&fr2=piv-web&fr=&tt=How+To+Make+Creme+Brulee+-+Genius+Kitchen&b=0&ni=21&no=7&ts=&tab=organic&sigr=LWLVlmDBggv1&sigb=wwT2JL1Yq4aB&sigi=JxBEV_eOGitY&sigt=.6_mfNVz6aQl&.crumb=xOPIxBzF5Yz&fr2=piv-web"
        },
        {
            id: 10,
            nom: "Fondant au Chocolat",
            description: "Gâteau moelleux avec cœur coulant au chocolat",
            prix: 9.90,
            image: "https://images.search.yahoo.com/images/view;_ylt=Awrjg8UOV1ppbusmFjqJzbkF;_ylu=c2VjA3NyBHNsawNpbWcEb2lkA2MyZjQ3ZjhlMjQ3NDQ1MDhkMWExYjYwMWIxNmMxNTNiBGdwb3MDNQRpdANiaW5n?back=https%3A%2F%2Fimages.search.yahoo.com%2Fsearch%2Fimages%3Fp%3DFondant%2Bau%2BChocolat%26ei%3DUTF-8%26fr2%3Dp%253As%252Cv%253Ai%252Cm%253Asb-top%26tab%3Dorganic%26ri%3D5&w=3072&h=2304&imgurl=assets.afcdn.com%2Frecipe%2F20170622%2F69732_w3072h2304c1cx1824cy1919.jpg&rurl=https%3A%2F%2Fwww.marmiton.org%2Frecettes%2Frecette_fondant-au-chocolat-au-coeur-coulant_90174.aspx&size=500KB&p=Fondant+au+Chocolat&oid=c2f47f8e24744508d1a1b601b16c153b&fr2=p%3As%2Cv%3Ai%2Cm%3Asb-top&fr=&tt=Fondant+au+chocolat+au+coeur+coulant+%3A+Recette+de+Fondant+au+chocolat+...&b=0&ni=75&no=5&ts=&tab=organic&sigr=yvKgw3BDTMHD&sigb=X2X7jlSuBJK2&sigi=3czbiBjWf2RB&sigt=BFT4Ri_7Ajku&.crumb=xOPIxBzF5Yz&fr2=p%3As%2Cv%3Ai%2Cm%3Asb-top"
        }
    ],
    boissons: [
        {
            id: 11,
            nom: "cafe",
            description: "Verre de Bordeaux AOC",
            prix: 6.50,
            image: "https://images.search.yahoo.com/images/view;_ylt=Awrigf5KV1ppNwQnHUaJzbkF;_ylu=c2VjA3NyBHNsawNpbWcEb2lkAzVhNTNiN2Q2N2MyYWU0YWRlNTdlNGZjOTFkYTE4MWU1BGdwb3MDMjMEaXQDYmluZw--?back=https%3A%2F%2Fimages.search.yahoo.com%2Fsearch%2Fimages%3Fp%3Dcaffe%26ei%3DUTF-8%26fr2%3Dp%253As%252Cv%253Ai%252Cm%253Asb-top%26tab%3Dorganic%26ri%3D23&w=1200&h=900&imgurl=ristorantepizzeriadamichi.it%2Fwp-content%2Fuploads%2F2022%2F04%2Fcaffe.jpg&rurl=https%3A%2F%2Fristorantepizzeriadamichi.it%2Fmenu%2Fcaffe-corretto%2F&size=77KB&p=caffe&oid=5a53b7d67c2ae4ade57e4fc91da181e5&fr2=p%3As%2Cv%3Ai%2Cm%3Asb-top&fr=&tt=Caff%C3%A8+e+Amari+%7C+Caff%C3%A8+Corretto+%7C+Ristorante+Pizzeria+Da+Michi&b=0&ni=75&no=23&ts=&tab=organic&sigr=Pf9Vc1RJIvoV&sigb=8GiWUSgyRZXd&sigi=Z3HoqVWbU1nz&sigt=UrYyM.JczvMb&.crumb=xOPIxBzF5Yz&fr2=p%3As%2Cv%3Ai%2Cm%3Asb-top"
        },
        {
            id: 12,
            nom: "Coca-Cola",
            description: "Canette 33cl",
            prix: 3.50,
            image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        },
        {
            id: 13,
            nom: "Eau Minérale",
            description: "Bouteille 50cl",
            prix: 2.50,
            image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
        }
    ]
};

let panier = [];
let utilisateurConnecte = null;

// ==================== INITIALISATION ====================
document.addEventListener('DOMContentLoaded', function() {
    chargerDonnees();
    afficherMenu('all');
    configurerMenuMobile();
    configurerFiltres();
    
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const aujourdhui = new Date().toISOString().split('T')[0];
        dateInput.min = aujourdhui;
        dateInput.value = aujourdhui;
    }
    
    configurerBoutonsAuth();
    prevenirSoumissionFormulaires();
});

// ==================== FONCTIONS DE GESTION DES DONNEE ====================
function chargerDonnees() {
    const panierData = localStorage.getItem('restodelice_panier');
    if (panierData) {
        panier = JSON.parse(panierData);
        mettreAJourPanier();
    }
    
    const userData = localStorage.getItem('restodelice_user_connecte');
    if (userData) {
        utilisateurConnecte = JSON.parse(userData);
        mettreAJourInterfaceUtilisateur();
        afficherHistoriqueUtilisateur();
    }
    
    const menuDataStorage = localStorage.getItem('restodelice_menu');
    if (menuDataStorage) {
        const menuSauvegarde = JSON.parse(menuDataStorage);
        ['entrees', 'plats', 'desserts', 'boissons'].forEach(categorie => {
            if (menuSauvegarde[categorie]) {
                menuData[categorie] = menuSauvegarde[categorie];
            }
        });
    }
    
    if (!localStorage.getItem('restodelice_utilisateurs')) {
        initialiserUtilisateursParDefaut();
    }
}

function sauvegarderPanier() {
    localStorage.setItem('restodelice_panier', JSON.stringify(panier));
}

function sauvegarderMenu() {
    localStorage.setItem('restodelice_menu', JSON.stringify(menuData));
}

function initialiserUtilisateursParDefaut() {
    const utilisateurs = [
        {
            id: 1,
            nom: "Administrateur",
            email: "admin@resto.com",
            telephone: "01 00 00 00 00",
            password: "admin123",
            role: "admin",
            dateInscription: new Date().toISOString(),
            reservations: [],
            commandes: []
        },
        {
            id: 2,
            nom: "Client Test",
            email: "client@resto.com",
            telephone: "06 12 34 56 78",
            password: "client123",
            role: "client",
            dateInscription: new Date().toISOString(),
            reservations: [],
            commandes: []
        }
    ];
    
    localStorage.setItem('restodelice_utilisateurs', JSON.stringify(utilisateurs));
}

function configurerBoutonsAuth() {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', afficherLoginModal);
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', seDeconnecter);
    }
}

function prevenirSoumissionFormulaires() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
        });
    });
}

// ==================== FONCTIONS D'INTERFACE UTILISATEUR ====================
function mettreAJourInterfaceUtilisateur() {
    const userName = document.getElementById('userName');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    const oldBadge = document.querySelector('.user-status');
    if (oldBadge) {
        oldBadge.remove();
    }
    
    if (utilisateurConnecte) {
        userName.textContent = utilisateurConnecte.nom;
        if (loginBtn) loginBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'inline-block';
        
        const statusBadge = document.createElement('span');
        statusBadge.className = `user-status ${utilisateurConnecte.role}`;
        statusBadge.textContent = utilisateurConnecte.role === 'admin' ? 'Administrateur' : 'Client';
        
        userName.parentNode.insertBefore(statusBadge, userName.nextSibling);
        
        if (utilisateurConnecte.role === 'admin') {
            ajouterBoutonAdmin();
        } else {
            retirerBoutonAdmin();
        }
        
        afficherHistoriqueUtilisateur();
        
    } else {
        userName.textContent = 'Invité';
        if (loginBtn) loginBtn.style.display = 'inline-block';
        if (logoutBtn) logoutBtn.style.display = 'none';
        
        document.getElementById('reservationsList').innerHTML = '<p class="empty-message">Connectez-vous pour voir vos réservations</p>';
        document.getElementById('commandesList').innerHTML = '<p class="empty-message">Vous n\'avez pas encore passé de commande</p>';
        
        retirerBoutonAdmin();
    }
}

function ajouterBoutonAdmin() {
    if (document.getElementById('adminBtn')) return;
    
    const navLinks = document.querySelector('.nav-links');
    if (!navLinks) return;
    
    const adminBtn = document.createElement('a');
    adminBtn.id = 'adminBtn';
    adminBtn.href = '#';
    adminBtn.innerHTML = '<i class="fas fa-cog"></i> Admin';
    adminBtn.style.color = '#e74c3c';
    adminBtn.style.fontWeight = 'bold';
    adminBtn.onclick = function(e) {
        e.preventDefault();
        afficherPanelAdmin();
    };
    
    navLinks.appendChild(adminBtn);
}

function retirerBoutonAdmin() {
    const adminBtn = document.getElementById('adminBtn');
    if (adminBtn) {
        adminBtn.remove();
    }
}

// ==================== FONCTIONS D'AUTHENTIFICATION ====================
function afficherLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'flex';
        document.getElementById('loginError').style.display = 'none';
        document.getElementById('loginError').textContent = '';
    }
}

function fermerLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function afficherRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.style.display = 'flex';
        document.getElementById('registerError').style.display = 'none';
        document.getElementById('registerError').textContent = '';
    }
}

function fermerRegisterModal() {
    const modal = document.getElementById('registerModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function fermerModal() {
    const modal = document.getElementById('confirmationModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function creerCompte() {
    fermerLoginModal();
    afficherRegisterModal();
}

function afficherLogin() {
    fermerRegisterModal();
    afficherLoginModal();
}

function motDePasseOublie() {
    alert('Fonctionnalité "Mot de passe oublié" à implémenter.\n\nPour le moment, utilisez :\n• Admin: admin@resto.com / admin123\n• Client: client@resto.com / client123');
}

function seConnecter() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorElement = document.getElementById('loginError');
    
    if (!email || !password) {
        errorElement.textContent = 'Veuillez remplir tous les champs';
        errorElement.style.display = 'block';
        return;
    }
    
    const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
    if (!utilisateursData) {
        errorElement.textContent = 'Aucun utilisateur enregistré';
        errorElement.style.display = 'block';
        return;
    }
    
    const utilisateurs = JSON.parse(utilisateursData);
    
    const utilisateur = utilisateurs.find(u => 
        u.email === email && u.password === password
    );
    
    if (!utilisateur) {
        errorElement.textContent = 'Email ou mot de passe incorrect';
        errorElement.style.display = 'block';
        return;
    }
    
    const { password: _, ...userSansPassword } = utilisateur;
    utilisateurConnecte = userSansPassword;
    
    localStorage.setItem('restodelice_user_connecte', JSON.stringify(userSansPassword));
    
    mettreAJourInterfaceUtilisateur();
    
    fermerLoginModal();
    
    afficherNotification(`Bienvenue ${utilisateur.nom} !`, 'succes');
    
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

function creerNouveauCompte() {
    const nom = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const telephone = document.getElementById('registerPhone').value;
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;
    const errorElement = document.getElementById('registerError');
    
    if (!nom || !email || !telephone || !password || !confirm) {
        errorElement.textContent = 'Veuillez remplir tous les champs';
        errorElement.style.display = 'block';
        return;
    }
    
    if (password.length < 6) {
        errorElement.textContent = 'Le mot de passe doit contenir au moins 6 caractères';
        errorElement.style.display = 'block';
        return;
    }
    
    if (password !== confirm) {
        errorElement.textContent = 'Les mots de passe ne correspondent pas';
        errorElement.style.display = 'block';
        return;
    }
    
    const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
    let utilisateurs = utilisateursData ? JSON.parse(utilisateursData) : [];
    
    if (utilisateurs.some(u => u.email === email)) {
        errorElement.textContent = 'Cet email est déjà utilisé';
        errorElement.style.display = 'block';
        return;
    }
    
    const nouvelUtilisateur = {
        id: Date.now(),
        nom: nom,
        email: email,
        telephone: telephone,
        password: password,
        role: 'client',
        dateInscription: new Date().toISOString(),
        reservations: [],
        commandes: []
    };
    
    utilisateurs.push(nouvelUtilisateur);
    
    localStorage.setItem('restodelice_utilisateurs', JSON.stringify(utilisateurs));
    
    const { password: _, ...userSansPassword } = nouvelUtilisateur;
    utilisateurConnecte = userSansPassword;
    localStorage.setItem('restodelice_user_connecte', JSON.stringify(userSansPassword));
    
    mettreAJourInterfaceUtilisateur();
    
    fermerRegisterModal();
    
    afficherNotification(`Compte créé avec succès ! Bienvenue ${nom}`, 'succes');
    
    document.getElementById('registerName').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPhone').value = '';
    document.getElementById('registerPassword').value = '';
    document.getElementById('registerConfirm').value = '';
}

function seDeconnecter() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        utilisateurConnecte = null;
        localStorage.removeItem('restodelice_user_connecte');
        mettreAJourInterfaceUtilisateur();
        afficherNotification('Vous êtes maintenant déconnecté', 'succes');
    }
}

// ==================== FONCTIONS DU MENU ====================
function configurerMenuMobile() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }
}

function configurerFiltres() {
    const boutons = document.querySelectorAll('.cat-btn');
    boutons.forEach(bouton => {
        bouton.addEventListener('click', function() {
            boutons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const categorie = this.dataset.category;
            afficherMenu(categorie);
        });
    });
}

function afficherMenu(categorie) {
    const container = document.getElementById('menuItems');
    if (!container) return;
    
    container.innerHTML = '';
    
    let tousLesPlats = [];
    if (categorie === 'all') {
        Object.values(menuData).forEach(cat => {
            tousLesPlats = tousLesPlats.concat(cat);
        });
    } else {
        tousLesPlats = menuData[categorie] || [];
    }
    
    tousLesPlats.forEach(plat => {
        const platElement = creerElementPlat(plat);
        container.appendChild(platElement);
    });
    
    if (tousLesPlats.length === 0) {
        container.innerHTML = '<p class="empty-message">Aucun plat disponible dans cette catégorie</p>';
    }
}

function creerElementPlat(plat) {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.dataset.id = plat.id;
    
    div.innerHTML = `
        <img src="${plat.image}" alt="${plat.nom}" onerror="this.src='https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'">
        <div class="item-content">
            <div class="item-header">
                <h3 class="item-title">${plat.nom}</h3>
                <span class="item-price">${plat.prix.toFixed(2)}DH</span>
            </div>
            <p class="item-description">${plat.description}</p>
            <div class="item-footer">
                <span class="item-category">${obtenirCategorie(plat.id)}</span>
                <button class="btn btn-primary" onclick="ajouterAuPanier(${plat.id})">
                    <i class="fas fa-cart-plus"></i> Ajouter
                </button>
            </div>
        </div>
    `;
    
    return div;
}

function obtenirCategorie(id) {
    for (const categorie in menuData) {
        const plat = menuData[categorie].find(p => p.id === id);
        if (plat) {
            switch(categorie) {
                case 'entrees': return 'Entrée';
                case 'plats': return 'Plat Principal';
                case 'desserts': return 'Dessert';
                case 'boissons': return 'Boisson';
                default: return categorie;
            }
        }
    }
    return '';
}

// ==================== FONCTIONS DU PANIER ====================
function ajouterAuPanier(id) {
    let platTrouve = null;
    for (const categorie in menuData) {
        const plat = menuData[categorie].find(p => p.id === id);
        if (plat) {
            platTrouve = plat;
            break;
        }
    }
    
    if (!platTrouve) return;
    
    const platExistant = panier.find(item => item.id === id);
    
    if (platExistant) {
        platExistant.quantite += 1;
    } else {
        panier.push({
            ...platTrouve,
            quantite: 1
        });
    }
    
    sauvegarderPanier();
    mettreAJourPanier();
    
    afficherNotification(`${platTrouve.nom} ajouté au panier !`);
}

function mettreAJourPanier() {
    const container = document.getElementById('cartItems');
    const totalElement = document.getElementById('totalPrice');
    
    if (!container || !totalElement) return;
    
    container.innerHTML = '';
    
    if (panier.length === 0) {
        container.innerHTML = '<p class="empty-message">Votre panier est vide</p>';
        totalElement.textContent = '0.00';
        return;
    }
    
    let total = 0;
    
    panier.forEach(item => {
        const sousTotal = item.prix * item.quantite;
        total += sousTotal;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <h4>${item.nom}</h4>
            <div class="cart-details">
                <div>
                    ${item.prix.toFixed(2)}€ × ${item.quantite}
                </div>
                <div>
                    <strong>${sousTotal.toFixed(2)}€</strong>
                    <button class="btn-icon" onclick="modifierQuantite(${item.id}, -1)" title="Diminuer">
                        <i class="fas fa-minus"></i>
                    </button>
                    <button class="btn-icon" onclick="modifierQuantite(${item.id}, 1)" title="Augmenter">
                        <i class="fas fa-plus"></i>
                    </button>
                    <button class="btn-icon" onclick="supprimerDuPanier(${item.id})" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(itemElement);
    });
    
    totalElement.textContent = total.toFixed(2);
}

function modifierQuantite(id, changement) {
    const item = panier.find(item => item.id === id);
    if (!item) return;
    
    item.quantite += changement;
    
    if (item.quantite <= 0) {
        supprimerDuPanier(id);
    } else {
        sauvegarderPanier();
        mettreAJourPanier();
    }
}

function supprimerDuPanier(id) {
    panier = panier.filter(item => item.id !== id);
    sauvegarderPanier();
    mettreAJourPanier();
    
    afficherNotification('Article supprimé du panier');
}

function validerCommande() {
    if (panier.length === 0) {
        afficherNotification('Votre panier est vide', 'erreur');
        return;
    }
    
    document.getElementById('commande').scrollIntoView({ behavior: 'smooth' });
    
    const adresseData = localStorage.getItem('restodelice_adresse');
    if (adresseData) {
        const adresse = JSON.parse(adresseData);
        document.getElementById('adresse').value = adresse.adresse || '';
        document.getElementById('ville').value = adresse.ville || '';
        document.getElementById('codepostal').value = adresse.codepostal || '';
    }
}

// ==================== FONCTIONS DE RÉSERVATION ====================
function reserverTable() {
    if (!utilisateurConnecte) {
        afficherNotification('Veuillez vous connecter pour réserver une table', 'erreur');
        afficherLoginModal();
        return;
    }
    
    const nom = document.getElementById('nom').value;
    const email = document.getElementById('email').value;
    const telephone = document.getElementById('telephone').value;
    const date = document.getElementById('date').value;
    const heure = document.getElementById('heure').value;
    const personnes = document.getElementById('personnes').value;
    const message = document.getElementById('message').value;
    
    if (!nom || !email || !telephone || !date || !heure || !personnes) {
        afficherNotification('Veuillez remplir tous les champs obligatoires', 'erreur');
        return;
    }
    
    const reservation = {
        id: Date.now(),
        nom: nom,
        email: email,
        telephone: telephone,
        date: date,
        heure: heure,
        personnes: parseInt(personnes),
        message: message,
        statut: 'confirmée',
        dateCreation: new Date().toISOString(),
        userId: utilisateurConnecte.id
    };
    
    ajouterReservationAUtilisateur(reservation);
    
    afficherModalConfirmation(`
        <h3>✅ Réservation confirmée !</h3>
        <p><strong>Numéro de réservation:</strong> #${reservation.id}</p>
        <p><strong>Nom:</strong> ${reservation.nom}</p>
        <p><strong>Date:</strong> ${formaterDate(reservation.date)} à ${reservation.heure}</p>
        <p><strong>Personnes:</strong> ${reservation.personnes}</p>
        <p>Nous vous avons envoyé un email de confirmation.</p>
    `);
    
    document.getElementById('nom').value = '';
    document.getElementById('email').value = '';
    document.getElementById('telephone').value = '';
    document.getElementById('date').value = new Date().toISOString().split('T')[0];
    document.getElementById('heure').value = '';
    document.getElementById('personnes').value = '2';
    document.getElementById('message').value = '';
    
    afficherHistoriqueUtilisateur();
}

function ajouterReservationAUtilisateur(reservation) {
    if (!utilisateurConnecte) return;
    
    const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
    if (!utilisateursData) return;
    
    let utilisateurs = JSON.parse(utilisateursData);
    const index = utilisateurs.findIndex(u => u.id === utilisateurConnecte.id);
    
    if (index !== -1) {
        if (!utilisateurs[index].reservations) {
            utilisateurs[index].reservations = [];
        }
        utilisateurs[index].reservations.push(reservation);
        localStorage.setItem('restodelice_utilisateurs', JSON.stringify(utilisateurs));
    }
}

function annulerReservation(reservationId) {
    if (!utilisateurConnecte) return;
    
    if (confirm('Êtes-vous sûr de vouloir annuler cette réservation ?')) {
        const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
        if (utilisateursData) {
            let utilisateurs = JSON.parse(utilisateursData);
            const index = utilisateurs.findIndex(u => u.id === utilisateurConnecte.id);
            
            if (index !== -1 && utilisateurs[index].reservations) {
                utilisateurs[index].reservations = utilisateurs[index].reservations.filter(r => r.id !== reservationId);
                localStorage.setItem('restodelice_utilisateurs', JSON.stringify(utilisateurs));
            }
        }
        
        afficherNotification('Réservation annulée');
        afficherHistoriqueUtilisateur();
    }
}

// ==================== FONCTIONS DE COMMANDE ====================
function confirmerCommande() {
    if (!utilisateurConnecte) {
        afficherNotification('Veuillez vous connecter pour passer commande', 'erreur');
        afficherLoginModal();
        return;
    }
    
    if (panier.length === 0) {
        afficherNotification('Votre panier est vide', 'erreur');
        return;
    }
    
    const adresse = document.getElementById('adresse').value;
    const ville = document.getElementById('ville').value;
    const codepostal = document.getElementById('codepostal').value;
    const livraison = document.getElementById('livraison').value;
    const paiement = document.getElementById('paiement').value;
    
    if (!adresse || !ville || !codepostal || !paiement) {
        afficherNotification('Veuillez remplir tous les champs obligatoires', 'erreur');
        return;
    }
    
    localStorage.setItem('restodelice_adresse', JSON.stringify({
        adresse: adresse,
        ville: ville,
        codepostal: codepostal,
        userId: utilisateurConnecte.id
    }));
    
    const total = panier.reduce((sum, item) => sum + (item.prix * item.quantite), 0);
    
    const commande = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: [...panier],
        total: total,
        adresse: adresse,
        ville: ville,
        codepostal: codepostal,
        livraison: livraison,
        paiement: paiement,
        statut: 'en préparation',
        userId: utilisateurConnecte.id
    };
    
    ajouterCommandeAUtilisateur(commande);
    
    afficherModalConfirmation(`
        <h3>✅ Commande confirmée !</h3>
        <p><strong>Numéro de commande:</strong> #${commande.id}</p>
        <p><strong>Total:</strong> ${total.toFixed(2)}DH</p>
        <p><strong>Mode de paiement:</strong> ${paiement}</p>
        <p><strong>Livraison:</strong> ${obtenirHeureLivraison(livraison)}</p>
        <p>Votre commande est en cours de préparation.</p>
    `);
    
    panier = [];
    sauvegarderPanier();
    mettreAJourPanier();
    
    document.getElementById('adresse').value = '';
    document.getElementById('ville').value = '';
    document.getElementById('codepostal').value = '';
    document.getElementById('livraison').value = 'asap';
    document.getElementById('paiement').value = '';
    
    afficherHistoriqueUtilisateur();
}

function ajouterCommandeAUtilisateur(commande) {
    if (!utilisateurConnecte) return;
    
    const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
    if (!utilisateursData) return;
    
    let utilisateurs = JSON.parse(utilisateursData);
    const index = utilisateurs.findIndex(u => u.id === utilisateurConnecte.id);
    
    if (index !== -1) {
        if (!utilisateurs[index].commandes) {
            utilisateurs[index].commandes = [];
        }
        utilisateurs[index].commandes.push(commande);
        localStorage.setItem('restodelice_utilisateurs', JSON.stringify(utilisateurs));
    }
}

// ==================== FONCTIONS D'HISTORIQUE UTILISATEUR ====================
function afficherHistoriqueUtilisateur() {
    if (!utilisateurConnecte) {
        document.getElementById('reservationsList').innerHTML = '<p class="empty-message">Connectez-vous pour voir vos réservations</p>';
        document.getElementById('commandesList').innerHTML = '<p class="empty-message">Vous n\'avez pas encore passé de commande</p>';
        return;
    }
    
    const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
    if (!utilisateursData) return;
    
    const utilisateurs = JSON.parse(utilisateursData);
    const utilisateur = utilisateurs.find(u => u.id === utilisateurConnecte.id);
    
    if (!utilisateur) return;
    
    afficherReservationsUtilisateur(utilisateur.reservations || []);
    afficherCommandesUtilisateur(utilisateur.commandes || []);
}

function afficherReservationsUtilisateur(reservationsUtilisateur) {
    const container = document.getElementById('reservationsList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (reservationsUtilisateur.length === 0) {
        container.innerHTML = '<p class="empty-message">Aucune réservation pour le moment</p>';
        return;
    }
    
    reservationsUtilisateur.sort((a, b) => new Date(b.dateCreation || b.date) - new Date(a.dateCreation || a.date));
    
    reservationsUtilisateur.forEach(reservation => {
        const itemElement = document.createElement('div');
        itemElement.className = 'reservation-item';
        itemElement.innerHTML = `
            <h4>Réservation #${reservation.id}</h4>
            <div class="reservation-details">
                <div>
                    <strong>${reservation.nom}</strong><br>
                    ${formaterDate(reservation.date)} à ${reservation.heure}<br>
                    ${reservation.personnes} personne${reservation.personnes > 1 ? 's' : ''}
                </div>
                <div>
                    <span class="statut-badge">${reservation.statut}</span><br>
                    <button class="btn-icon" onclick="annulerReservation(${reservation.id})" title="Annuler">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
        `;
        
        container.appendChild(itemElement);
    });
}

function afficherCommandesUtilisateur(commandesUtilisateur) {
    const container = document.getElementById('commandesList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (commandesUtilisateur.length === 0) {
        container.innerHTML = '<p class="empty-message">Vous n\'avez pas encore passé de commande</p>';
        return;
    }
    
    commandesUtilisateur.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    commandesUtilisateur.forEach(commande => {
        const itemElement = document.createElement('div');
        itemElement.className = 'commande-item';
        
        const totalArticles = commande.items.reduce((sum, item) => sum + item.quantite, 0);
        
        itemElement.innerHTML = `
            <h4>Commande #${commande.id}</h4>
            <div class="commande-details">
                <div><strong>Date:</strong> ${formaterDate(commande.date)}</div>
                <div><strong>Articles:</strong> ${totalArticles} article${totalArticles > 1 ? 's' : ''}</div>
                <div><strong>Total:</strong> ${commande.total.toFixed(2)}DH</div>
                <div><strong>Statut:</strong> <span class="statut-badge">${commande.statut}</span></div>
                <div><strong>Livraison:</strong> ${obtenirHeureLivraison(commande.livraison)}</div>
            </div>
        `;
        
        container.appendChild(itemElement);
    });
}

// ==================== FONCTIONS D'ADMINISTRATION ====================
function afficherPanelAdmin() {
    if (!utilisateurConnecte || utilisateurConnecte.role !== 'admin') {
        afficherNotification('Accès réservé aux administrateurs', 'erreur');
        return;
    }
    
    const modal = document.createElement('div');
    modal.id = 'adminModal';
    modal.className = 'modal';
    modal.style.display = 'flex';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="fermerAdminModal()">&times;</span>
            <div class="admin-panel">
                <h2><i class="fas fa-cog"></i> Panel d'Administration</h2>
                <div class="admin-tabs">
                    <button class="admin-tab active" onclick="changerOngletAdmin('menu')">Gestion Menu</button>
                    <button class="admin-tab" onclick="changerOngletAdmin('utilisateurs')">Utilisateurs</button>
                </div>
                
                <div id="adminMenuContent" class="admin-content">
                    <h3>Gestion du Menu</h3>
                    <div class="admin-actions">
                        <button class="btn btn-primary" onclick="ajouterNouveauPlat()">
                            <i class="fas fa-plus"></i> Ajouter un plat
                        </button>
                    </div>
                    
                    <div class="admin-menu-list" id="adminMenuList">
                        <!-- Les plats seront chargés ici -->
                    </div>
                </div>
                
                <div id="adminUsersContent" class="admin-content" style="display: none;">
                    <h3>Gestion des Utilisateurs</h3>
                    <div id="adminUsersList">
                        <!-- Les utilisateurs seront chargés ici -->
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    chargerMenuAdmin();
    chargerUtilisateursAdmin();
}

function fermerAdminModal() {
    const modal = document.getElementById('adminModal');
    if (modal) {
        modal.remove();
    }
}

function fermerAddMenuModal() {
    const modal = document.getElementById('addMenuModal');
    if (modal) {
        modal.remove();
    }
}

function fermerEditMenuModal() {
    const modal = document.getElementById('editMenuModal');
    if (modal) {
        modal.remove();
    }
}

function changerOngletAdmin(onglet) {
    document.querySelectorAll('.admin-content').forEach(content => {
        content.style.display = 'none';
    });
    
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    const contentId = 'admin' + onglet.charAt(0).toUpperCase() + onglet.slice(1) + 'Content';
    const contentElement = document.getElementById(contentId);
    if (contentElement) {
        contentElement.style.display = 'block';
    }
    
    event.target.classList.add('active');
}

function chargerMenuAdmin() {
    const container = document.getElementById('adminMenuList');
    if (!container) return;
    
    container.innerHTML = '';
    
    const categories = {
        'entrees': 'Entrées',
        'plats': 'Plats Principaux',
        'desserts': 'Desserts',
        'boissons': 'Boissons'
    };
    
    Object.entries(categories).forEach(([categorieKey, categorieNom]) => {
        const categorieTitle = document.createElement('h4');
        categorieTitle.textContent = categorieNom;
        categorieTitle.style.margin = '1.5rem 0 0.5rem 0';
        categorieTitle.style.color = '#2c3e50';
        container.appendChild(categorieTitle);
        
        if (!menuData[categorieKey] || menuData[categorieKey].length === 0) {
            const emptyMsg = document.createElement('p');
            emptyMsg.textContent = 'Aucun plat dans cette catégorie';
            emptyMsg.style.color = '#999';
            emptyMsg.style.fontStyle = 'italic';
            container.appendChild(emptyMsg);
            return;
        }
        
        menuData[categorieKey].forEach(plat => {
            const platElement = document.createElement('div');
            platElement.className = 'admin-menu-item';
            platElement.innerHTML = `
                <div class="admin-item-info">
                    <strong>${plat.nom}</strong> ${plat.prix.toFixed(2)} DH
                    <br>
                    <small>${plat.description}</small>
                </div>
                <div class="admin-item-actions">
                    <button class="btn-icon" onclick="modifierPlat(${plat.id})" title="Modifier">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" onclick="supprimerPlat(${plat.id})" title="Supprimer">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            container.appendChild(platElement);
        });
    });
}

function chargerUtilisateursAdmin() {
    const container = document.getElementById('adminUsersList');
    if (!container) return;
    
    container.innerHTML = '';
    
    const utilisateursData = localStorage.getItem('restodelice_utilisateurs');
    if (!utilisateursData) return;
    
    const utilisateurs = JSON.parse(utilisateursData);
    
    if (utilisateurs.length === 0) {
        container.innerHTML = '<p class="empty-message">Aucun utilisateur</p>';
        return;
    }
    
    utilisateurs.forEach(utilisateur => {
        const userElement = document.createElement('div');
        userElement.className = 'admin-menu-item';
        
        const reservationsCount = utilisateur.reservations ? utilisateur.reservations.length : 0;
        const commandesCount = utilisateur.commandes ? utilisateur.commandes.length : 0;
        
        userElement.innerHTML = `
            <div class="admin-item-info">
                <strong>${utilisateur.nom}</strong> 
                <span class="statut-badge ${utilisateur.role}">${utilisateur.role === 'admin' ? 'Administrateur' : 'Client'}</span>
                <br>
                <small>${utilisateur.email}</small>
                <br>
                <small>Inscrit le: ${formaterDate(utilisateur.dateInscription)}</small>
            </div>
            <div class="admin-item-actions">
                <small>Réservations: ${reservationsCount} | Commandes: ${commandesCount}</small>
            </div>
        `;
        container.appendChild(userElement);
    });
}

function ajouterNouveauPlat() {
    const modal = document.createElement('div');
    modal.id = 'addMenuModal';
    modal.className = 'modal';
    modal.style.display = 'flex';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="fermerAddMenuModal()">&times;</span>
            <div class="admin-form">
                <h3><i class="fas fa-plus"></i> Ajouter un nouveau plat</h3>
                <div id="addMenuError" class="error-message"></div>
                
                <div class="form-group">
                    <label for="platNom">Nom du plat *</label>
                    <input type="text" id="platNom" placeholder="Nom du plat">
                </div>
                
                <div class="form-group">
                    <label for="platDescription">Description *</label>
                    <textarea id="platDescription" rows="3" placeholder="Description du plat"></textarea>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="platPrix">Prix (DH) *</label>
                        <input type="number" id="platPrix" placeholder="0.00" step="0.01" min="0">
                    </div>
                    <div class="form-group">
                        <label for="platCategorie">Catégorie *</label>
                        <select id="platCategorie">
                            <option value="">Choisir une catégorie</option>
                            <option value="entrees">Entrées</option>
                            <option value="plats">Plats Principaux</option>
                            <option value="desserts">Desserts</option>
                            <option value="boissons">Boissons</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="platImage">URL de l'image *</label>
                    <input type="text" id="platImage" placeholder="https://images.unsplash.com/photo-...">
                    <small>Utilisez une image Unsplash ou autre</small>
                </div>
                
                <button class="btn btn-primary btn-block" onclick="validerAjoutPlat()">
                    <i class="fas fa-save"></i> Ajouter le plat
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function validerAjoutPlat() {
    const nom = document.getElementById('platNom').value;
    const description = document.getElementById('platDescription').value;
    const prix = parseFloat(document.getElementById('platPrix').value);
    const categorie = document.getElementById('platCategorie').value;
    const image = document.getElementById('platImage').value;
    const errorElement = document.getElementById('addMenuError');
    
    if (!nom || !description || !prix || !categorie || !image) {
        errorElement.textContent = 'Veuillez remplir tous les champs';
        errorElement.style.display = 'block';
        return;
    }
    
    if (prix <= 0) {
        errorElement.textContent = 'Le prix doit être supérieur à 0';
        errorElement.style.display = 'block';
        return;
    }
    
    if (!menuData[categorie]) {
        errorElement.textContent = 'Catégorie invalide';
        errorElement.style.display = 'block';
        return;
    }
    
    let maxId = 0;
    Object.values(menuData).forEach(cat => {
        cat.forEach(plat => {
            if (plat.id > maxId) maxId = plat.id;
        });
    });
    
    const nouveauPlat = {
        id: maxId + 1,
        nom: nom,
        description: description,
        prix: prix,
        image: image
    };
    
    menuData[categorie].push(nouveauPlat);
    
    sauvegarderMenu();
    
    chargerMenuAdmin();
    
    const activeBtn = document.querySelector('.cat-btn.active');
    if (activeBtn) {
        afficherMenu(activeBtn.dataset.category);
    }
    
    fermerAddMenuModal();
    afficherNotification('Plat ajouté avec succès !', 'succes');
}

function modifierPlat(id) {
    let platAModifier = null;
    let categoriePlat = null;
    
    for (const categorie in menuData) {
        const plat = menuData[categorie].find(p => p.id === id);
        if (plat) {
            platAModifier = plat;
            categoriePlat = categorie;
            break;
        }
    }
    
    if (!platAModifier) return;
    
    const modal = document.createElement('div');
    modal.id = 'editMenuModal';
    modal.className = 'modal';
    modal.style.display = 'flex';
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal" onclick="fermerEditMenuModal()">&times;</span>
            <div class="admin-form">
                <h3><i class="fas fa-edit"></i> Modifier le plat</h3>
                <div id="editMenuError" class="error-message"></div>
                
                <div class="form-group">
                    <label for="editPlatNom">Nom du plat *</label>
                    <input type="text" id="editPlatNom" value="${platAModifier.nom}">
                </div>
                
                <div class="form-group">
                    <label for="editPlatDescription">Description *</label>
                    <textarea id="editPlatDescription" rows="3">${platAModifier.description}</textarea>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label for="editPlatPrix">Prix (DH) *</label>
                        <input type="number" id="editPlatPrix" value="${platAModifier.prix}" step="0.01" min="0">
                    </div>
                    <div class="form-group">
                        <label for="editPlatCategorie">Catégorie *</label>
                        <select id="editPlatCategorie">
                            <option value="entrees" ${categoriePlat === 'entrees' ? 'selected' : ''}>Entrées</option>
                            <option value="plats" ${categoriePlat === 'plats' ? 'selected' : ''}>Plats Principaux</option>
                            <option value="desserts" ${categoriePlat === 'desserts' ? 'selected' : ''}>Desserts</option>
                            <option value="boissons" ${categoriePlat === 'boissons' ? 'selected' : ''}>Boissons</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="editPlatImage">URL de l'image *</label>
                    <input type="text" id="editPlatImage" value="${platAModifier.image}">
                </div>
                
                <div class="form-row">
                    <button class="btn btn-primary" onclick="validerModificationPlat(${id}, '${categoriePlat}')">
                        <i class="fas fa-save"></i> Enregistrer
                    </button>
                    <button class="btn btn-secondary" onclick="fermerEditMenuModal()">
                        <i class="fas fa-times"></i> Annuler
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function validerModificationPlat(id, ancienneCategorie) {
    const nom = document.getElementById('editPlatNom').value;
    const description = document.getElementById('editPlatDescription').value;
    const prix = parseFloat(document.getElementById('editPlatPrix').value);
    const nouvelleCategorie = document.getElementById('editPlatCategorie').value;
    const image = document.getElementById('editPlatImage').value;
    const errorElement = document.getElementById('editMenuError');
    
    if (!nom || !description || !prix || !nouvelleCategorie || !image) {
        errorElement.textContent = 'Veuillez remplir tous les champs';
        errorElement.style.display = 'block';
        return;
    }
    
    if (prix <= 0) {
        errorElement.textContent = 'Le prix doit être supérieur à 0';
        errorElement.style.display = 'block';
        return;
    }
    
    const index = menuData[ancienneCategorie].findIndex(p => p.id === id);
    if (index !== -1) {
        menuData[ancienneCategorie].splice(index, 1);
    }
    
    if (!menuData[nouvelleCategorie]) {
        menuData[nouvelleCategorie] = [];
    }
    
    menuData[nouvelleCategorie].push({
        id: id,
        nom: nom,
        description: description,
        prix: prix,
        image: image
    });
    
    sauvegarderMenu();
    
    chargerMenuAdmin();
    
    const activeBtn = document.querySelector('.cat-btn.active');
    if (activeBtn) {
        afficherMenu(activeBtn.dataset.category);
    }
    
    fermerEditMenuModal();
    afficherNotification('Plat modifié avec succès !', 'succes');
}

function supprimerPlat(id) {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce plat ?')) return;
    
    for (const categorie in menuData) {
        const index = menuData[categorie].findIndex(p => p.id === id);
        if (index !== -1) {
            menuData[categorie].splice(index, 1);
            break;
        }
    }
    
    sauvegarderMenu();
    
    chargerMenuAdmin();
    
    const activeBtn = document.querySelector('.cat-btn.active');
    if (activeBtn) {
        afficherMenu(activeBtn.dataset.category);
    }
    
    panier = panier.filter(item => item.id !== id);
    sauvegarderPanier();
    mettreAJourPanier();
    
    afficherNotification('Plat supprimé avec succès !', 'succes');
}

// ==================== FONCTIONS UTILITAIRES ====================
function formaterDate(dateStr) {
    try {
        const date = new Date(dateStr);
        return date.toLocaleDateString('fr-FR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    } catch (e) {
        return dateStr;
    }
}

function obtenirHeureLivraison(livraison) {
    switch(livraison) {
        case 'asap': return 'Dès que possible';
        case '13:00': return '13:00 - 14:00';
        case '14:00': return '14:00 - 15:00';
        case '19:00': return '19:00 - 20:00';
        case '20:00': return '20:00 - 21:00';
        default: return livraison;
    }
}

function afficherNotification(message, type = 'succes') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        background-color: ${type === 'succes' ? '#2ecc71' : '#e74c3c'};
        color: white;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function afficherModalConfirmation(contenu) {
    const modal = document.getElementById('confirmationModal');
    const modalContent = document.getElementById('modalContent');
    
    if (modal && modalContent) {
        modalContent.innerHTML = contenu;
        modal.style.display = 'flex';
    }
}

// ==================== ÉVÉNEMENTS GLOBAUX ====================
window.addEventListener('click', function(event) {
    const confirmationModal = document.getElementById('confirmationModal');
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const adminModal = document.getElementById('adminModal');
    const addMenuModal = document.getElementById('addMenuModal');
    const editMenuModal = document.getElementById('editMenuModal');
    
    if (confirmationModal && event.target === confirmationModal) {
        fermerModal();
    }
    
    if (loginModal && event.target === loginModal) {
        fermerLoginModal();
    }
    
    if (registerModal && event.target === registerModal) {
        fermerRegisterModal();
    }
    
    if (adminModal && event.target === adminModal) {
        fermerAdminModal();
    }
    
    if (addMenuModal && event.target === addMenuModal) {
        fermerAddMenuModal();
    }
    
    if (editMenuModal && event.target === editMenuModal) {
        fermerEditMenuModal();
    }
});

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        fermerModal();
        fermerLoginModal();
        fermerRegisterModal();
        fermerAdminModal();
        fermerAddMenuModal();
        fermerEditMenuModal();
    }
});