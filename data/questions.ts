
import { Question } from '../types';

export const SAMPLE_QUESTIONS: Question[] = [
  {
    id: '1',
    category: 'right-of-way',
    points: 5,
    questionDe: "Was gilt bei dieser Rechts-vor-Links Kreuzung?",
    questionKa: "რას ნიშნავს 'მარჯვნიდან უპირატესობის' წესი ამ გზაჯვარედინზე?",
    optionsDe: [
      "Ich muss warten, wenn ein Fahrzeug von rechts kommt.",
      "Ich darf immer zuerst fahren.",
      "Fahrzeuge von links haben Vorrang."
    ],
    optionsKa: [
      "უნდა დაველოდო, თუ ავტომობილი მოდის მარჯვნიდან.",
      "ყოველთვის მე მაქვს გავლის უფლება.",
      "მარცხნიდან მომავალ ავტომობილებს აქვთ უპირატესობა."
    ],
    correctIndices: [0],
    explanationDe: "In Deutschland gilt an Kreuzungen ohne Schilder 'Rechts vor Links'.",
    explanationKa: "გერმანიაში გზაჯვარედინებზე ნიშნების გარეშე მოქმედებს წესი: 'მარჯვნიდან მომავალს აქვს უპირატესობა'."
  },
  {
    id: '2',
    category: 'signs',
    points: 3,
    questionDe: "Was bedeutet das blaue Schild mit dem weißen Fahrrad?",
    questionKa: "რას ნიშნავს ლურჯი ნიშანი თეთრი ველოსიპედით?",
    optionsDe: [
      "Sonderweg für Radfahrer (Benutzungspflicht)",
      "Verbot für Radfahrer",
      "Empfehlung für Radfahrer"
    ],
    optionsKa: [
      "სავალდებულო გზა ველოსიპედისტებისთვის",
      "ველოსიპედით მოძრაობა აკრძალულია",
      "რეკომენდაცია ველოსიპედისტებისთვის"
    ],
    correctIndices: [0],
    explanationDe: "Blaue Schilder mit Symbolen sind Gebotszeichen. Radfahrer müssen diesen Weg benutzen.",
    explanationKa: "ლურჯი ნიშნები სიმბოლოებით არის სავალდებულო ნიშნები. ველოსიპედისტები ვალდებულნი არიან ისარგებლონ ამ გზით."
  },
  {
    id: '3',
    category: 'environment',
    points: 2,
    questionDe: "Sie fahren in die Münchner Umweltzone. Was benötigen Sie?",
    questionKa: "თქვენ შედიხართ მიუნხენის გარემოსდაცვით ზონაში (Umweltzone). რა გჭირდებათ?",
    optionsDe: [
      "Eine grüne Umweltplakette",
      "Eine Parkscheibe",
      "Einen Anwohnerparkausweis"
    ],
    optionsKa: [
      "მწვანე ეკოლოგიური სტიკერი (Umweltplakette)",
      "პარკირების დისკი",
      "ადგილობრივი მაცხოვრებლის პარკირების ნებართვა"
    ],
    correctIndices: [0],
    explanationDe: "In weiten Teilen Münchens ist eine grüne Plakette Pflicht.",
    explanationKa: "მიუნხენის დიდ ნაწილში მწვანე სტიკერი (Plakette) სავალდებულოა."
  }
];
