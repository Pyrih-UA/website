export function JuryPlaceholder() {
  return (
    <div className="jury-placeholder">
      <p>Склад журі буде оголошено пізніше.</p>
      <ul className="jury-placeholder-grid" role="list">
        {[1, 2, 3, 4, 5].map((slot) => (
          <li key={slot} className="jury-placeholder-card">
            <div className="jury-placeholder-portrait" aria-hidden="true" />
            <div className="jury-placeholder-caption">
              <strong>Ім’я члена журі</strong>
              <span>Роль або фах</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
