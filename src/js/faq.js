import Accordion from "accordion-js";
import "accordion-js/accordion.min.css";

new Accordion(".faq-list", {
  duration: 300,
  showMultiple: false, // открытие одного закрывает остальные
  openOnInit: [0], // первый пункт раскрыт по умолчанию
});
