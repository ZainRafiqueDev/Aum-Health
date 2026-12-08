import styled from 'styled-components';
import { footer } from '../content/site-content.js';
import Logo from './Logo.jsx';
import { Container } from '../styles/primitives.js';

const FooterEl = styled.footer.attrs({ id: 'contact' })`
  background: var(--color-bg-alt);
  border-top: 1px solid var(--color-border);
  padding: var(--space-5) 0 var(--space-4);
`;

const Inner = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
`;

const Brand = styled.div`
  p {
    margin: 0.25rem 0;
    color: var(--color-text-muted);
    font-size: var(--fs-small);
  }

  a {
    color: var(--color-text-muted);
  }
`;

const Seal = styled.a`
  display: inline-block;
  line-height: 0;

  img {
    display: block;
    max-width: none;
  }
`;

const PolicyLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-3);
  font-size: var(--fs-small);
  font-weight: 600;

  a {
    text-decoration: none;
    color: var(--color-navy-700);
  }
`;

const Copyright = styled.p`
  font-size: var(--fs-small);
  color: var(--color-text-muted);
  margin: 0;
`;

const StatesNotice = styled.p`
  font-size: var(--fs-small);
  color: var(--color-text-muted);
  margin: 0;
`;

export default function Footer() {
  return (
    <FooterEl>
      <Inner>
        <Brand>
          <Logo />
          <p><a href={`mailto:${footer.contact.email}`}>{footer.contact.email}</a></p>
          {footer.contact.phone && <p>{footer.contact.phone}</p>}
          {footer.contact.address && <p>{footer.contact.address}</p>}
        </Brand>

        {footer.legitScriptSeal && (
          <Seal
            href={footer.legitScriptSeal.href}
            target="_blank"
            rel="noopener noreferrer"
            title={footer.legitScriptSeal.title}
          >
            <img
              src={footer.legitScriptSeal.src}
              alt={footer.legitScriptSeal.alt}
              width={footer.legitScriptSeal.width}
              height={footer.legitScriptSeal.height}
            />
          </Seal>
        )}

        <PolicyLinks aria-label="Policies">
          {footer.policyLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </PolicyLinks>

        {footer.legalEntity && (
          <StatesNotice>
            AUM Health is operated by {footer.legalEntity}
            {footer.legalEntityAddress && <>, {footer.legalEntityAddress}</>}
            {footer.partners?.length > 0 && (
              <>
                , in partnership with{' '}
                {footer.partners.map((partner, i) => (
                  <span key={partner.label}>
                    <a href={partner.href} target="_blank" rel="noopener noreferrer">
                      {partner.label}
                    </a>
                    {i < footer.partners.length - 2 && ', '}
                    {i === footer.partners.length - 2 && ' and '}
                  </span>
                ))}
              </>
            )}
            .
          </StatesNotice>
        )}

        {footer.statesNotOperationalNotice && (
          <StatesNotice>{footer.statesNotOperationalNotice}</StatesNotice>
        )}

        <Copyright>{footer.copyright}</Copyright>
      </Inner>
    </FooterEl>
  );
}
