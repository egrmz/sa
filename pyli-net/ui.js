// Поиск по заголовкам и ключевым словам в шапке и подвале.
jQuery(function ($) {
  const keys = ['новости зимний уход', 'прайс седан кроссовер минивэн химчистка экспресс уборка комплекс', 'контакты адрес оплата карта подготовка видео', 'калькулятор шерсть стоимость заявка'];
  const pages = $('header nav a');
  $('.finder').each(function () {
    const results = $(this).find('.matches');
    $(this).find('input').on('input', function () {
      const term = $(this).val().trim().toLowerCase();
      const found = pages.filter(function (i) {
        return ($(this).text() + ' ' + keys[i]).toLowerCase().includes(term);
      });
      results.empty();
      if (found.length) results.append(found.clone());
      else results.text('Ничего не найдено');
    }).trigger('input');
  });
  // Справка открывает один ответ за раз.
  $('.faq').on('toggle', function () {
    if (this.open) $('.faq').not(this).prop('open', false);
  });
  // Фильтр прайса оставляет выбранный класс автомобиля.
  $('#class-filter').on('change', function () {
    const choice = this.value;
    $('#rates article').each(function (i) {
      $(this).toggle(choice === 'all' || Number(choice) === i);
    });
    $('#rates').toggleClass('single', choice !== 'all');
  });
});
