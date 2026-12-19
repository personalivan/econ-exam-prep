import { TOPICS } from '../../data/topics';
import { SECTION_TITLES } from '../../types';
import type { Section } from '../../types';

export function FormulasPage() {
  const sections: Section[] = ['econ', 'mgmt', 'fin'];
  return (
    <div>
      <div className="page-title">Шпаргалка формул</div>
      <p className="muted small" style={{ marginTop: -4, marginBottom: 10 }}>
        Все формулы всех тем в одном месте. Для расчётных заданий групп Б и В.
      </p>
      {sections.map((sec) => {
        const list = TOPICS.filter((t) => t.section === sec && t.formulas.length > 0);
        if (list.length === 0) return null;
        return (
          <div key={sec}>
            <h2 className="section-h">{SECTION_TITLES[sec]}</h2>
            {list.map((t) => (
              <div className="card" key={t.id}>
                <div className="row spread" style={{ marginBottom: 6 }}>
                  <b className="small">
                    {t.id}. {t.title}
                  </b>
                </div>
                {t.formulas.map((f) => (
                  <div className="formula" key={f.name}>
                    <div className="small muted">{f.name}</div>
                    <div className="expr">{f.expr}</div>
                    {f.note && <div className="small muted">{f.note}</div>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
