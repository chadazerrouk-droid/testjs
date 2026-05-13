document.getElementById('add-proposition').addEventListener('click', function () {
    // Créer un div pour contenir la proposition
    const div = document.createElement('div');

    // Créer la case à cocher
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Créer le champ texte
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Texte de la proposition';

    // Ajouter les éléments au div
    div.appendChild(checkbox);
    div.appendChild(input);

    // Ajouter le div dans la zone des propositions
    document.getElementById('propositions').appendChild(div);
});

document.getElementById('form-question').addEventListener('submit', function (e) {
    e.preventDefault();

    // Lire les valeurs du formulaire
    const proprietaire = document.getElementById('proprietaire').value;
    const nomExamen = document.getElementById('nomExamen').value;
    const enonce = document.getElementById('Enonce').value;
    const duree = document.getElementById('duree').value;
    const points = document.getElementById('points').value;

    // Récupérer les propositions
    const propositions = [];

    document.querySelectorAll('#propositions div').forEach(function (div) {
        const inputs = div.querySelectorAll('input');

        const checkbox = inputs[0];
        const texte = inputs[1].value;

        propositions.push({
            texte: texte,
            correcte: checkbox.checked
        });
    });

    // Créer l'objet question
    const question = {
        proprietaire: proprietaire,
        nomExamen: nomExamen,
        enonce: enonce,
        duree: duree,
        points: points,
        propositions: propositions
    };

    // Afficher la question dans la console
    console.log(question);

    alert('Question ajoutée avec succès !');

    // Réinitialiser le formulaire
    this.reset();
    document.getElementById('propositions').innerHTML = '';
});