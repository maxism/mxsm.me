import { Fragment } from "react";
import { PlateHead } from "@/components/ui/PlateHead";
import type { Dictionary } from "@/i18n/types";

type PlateCurrentlyProps = {
  dict: Dictionary;
};

export function PlateCurrently({ dict }: PlateCurrentlyProps) {
  const p = dict.plates.currently;

  return (
    <section className="plate" id="plate-02" aria-labelledby="h-02">
      <PlateHead
        title={p.heading}
        titleGlitch={p.headingGlitch}
        titleId="h-02"
        minimal
      />

      <div className="roles">
        {p.roles.map((role) => (
          <article key={role.n} className="role" data-n={role.n}>
            <div className="role-spine">
              <span className="role-n">{role.n}</span>
              <span className="role-bar" aria-hidden="true" />
            </div>
            <div className="role-body">
              <h3 className="role-name">
                {role.href ? (
                  <a href={role.href} rel="noopener noreferrer">
                    {role.name}
                    <span className="role-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ) : (
                  role.name
                )}
              </h3>
              <p className="role-prose">
                {role.prose}
                {role.link && (
                  <>
                    {" · "}
                    <a href={role.link.href} rel="noopener noreferrer">
                      {role.link.label}
                    </a>
                  </>
                )}
              </p>
              {role.press && (
                <p className="role-prose">
                  {role.press.lead}{" "}
                  {role.press.items.map((item, i, all) => (
                    <Fragment key={item.href}>
                      {i > 0 && (i === all.length - 1 ? ` ${p.and} ` : ", ")}
                      <a href={item.href} rel="noopener noreferrer">
                        {item.label}
                      </a>
                    </Fragment>
                  ))}
                  .
                </p>
              )}
            </div>
            {role.facts && (
              <dl className="role-facts">
                {role.facts.map((fact) => (
                  <div key={fact.key}>
                    <dt>{fact.key}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
