// LE PARQUET DE CARTE 
interface ParquetDeCarte {
cartes: string[]; // coeur, AS, ROI  etc...
nombreDeCarte: number; 
estCeQueLeParquetDeCarteEstMelange: boolean;
derniereCartePiochee: string | null;

}
// LA CARTE
interface Carte {
    valeur: string;
    couleur: string;
}

// LA REGLE DU JEU 
interface RegleDuJeu {
    nombreDeCarteDistribuees: number;
    scoreMinimum: number;
    scoreMaxi: number;
    peutPiocher: boolean;
    peutPasser: boolean;
}

// JOUEURS
interface Joueur{
    nom: string;
    carteEnMain :string[];
     carteSurLaTable: string[];
     estCeQueLeJoueurPeutJouer: boolean;
     tour: number;
     estCeQueLeJoueurAGagne: boolean;   
}

// MAIN DE JOUEUR
interface MainDuJoueur {
    carte: string;
    nombreDeCarte: number;
    valeurTotal: number;
}

// PARTIE DU JEU
interface UnePartie {
    nomDuJeu: string;
    nombreDeCarte: number;
    nombreDeJoueurs: number;
    nombreDeJoueursMaxi: number;
    scoreMaxi: number;
    joueur: Joueur[];
    estCeQueLeEstTermine: boolean;
    dateDeDebut: Date | string;
    dateDeFin: Date | string;
    quiAGagne: string | null;
    variablecomposite: string | Date | number | boolean;

}

// TOUR DU JEU 
interface TourDuJeu {
    numeroDuTourDuJeu: number;
    joueurActuel: string;
    actionEffectuee:    string // "piochée", "jouée", "passée"
    estCeQueLeTourEstTermine: boolean;
}

// RESULTAT
interface resultat {
    gagnant: string | null;
    scoreFinal: number  ;
    nomberDeTour: number;
    dureeDeLaPartie: number  // en secondes
}

// STATISTIQUES DE JOUEUR
interface statistique {
    joueur: Joueur; // ici on récupère le nom du joueuer 
    nombreDePartieJouee: number; // le nombre de partie qu'il a joué
    nombreDeVictoire: number; 
    nombreDeDeFaite: number;
    scoreTotal: number;
    

}
