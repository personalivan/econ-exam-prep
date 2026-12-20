import { LITERATURE } from '../../data/literature';
import { Icon } from '../../components/Icon';
import { SECTION_TITLES } from '../../types';
import type { Section } from '../../types';

export function LiteraturePage() {
  const sections: Array<Section | 'all'> = ['econ', 'mgmt', 'fin'];
  return (
    <div>
      <div className="page-title">Литература</div>
      <p className="muted small" style={{ marginTop: -4, marginBottom: 10 }}>
        {LITERATURE.length} источников из официальной программы ВИ (раздел IV). Часть доступна онлайн.
      </p>
      {sections.map((sec) => {
        const list = LITERATURE.filter((l) => l.section === sec);
        if (list.length === 0) return null;
        return (
          <div key={sec}>
            <h2 className="section-h">{SECTION_TITLES[sec as Section]}</h2>
            {list.map((l) => (
              <div className="card" key={l.id}>
                <div className="row" style={{ alignItems: 'baseline', gap: 8 }}>
                  <span className="chip">{l.id}</span>
                  <div>
                    <div>{l.title}</div>
                    <div className="small muted">
                      {l.author} · {l.publisher}, {l.year}
                    </div>
                  </div>
                </div>
                {l.url && (
                  <p className="small lit-link">
                    <Icon name="link" size={14} />{' '}
                    <a href={l.url} target="_blank" rel="noreferrer">
                      Открыть онлайн
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
