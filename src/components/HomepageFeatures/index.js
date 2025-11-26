import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Comprehensive Learning Path',
    image: require('@site/static/img/mcp_banner.jpg').default,
    description: (
      <>
        Master MCP through 11 structured sections, from HTTP fundamentals to advanced
        implementations. Progress from foundational concepts to production-ready patterns
        with clear, hands-on guidance at every step.
      </>
    ),
  },
  {
    title: 'Hands-On Projects',
    image: require('@site/static/img/mcp_server_client.jpg').default,
    description: (
      <>
        Build real MCP servers and clients using Python SDK. Learn by doing with
        practical examples covering Tools, Resources, Prompts, Sampling, and advanced
        capabilities like OAuth 2.1 authentication.
      </>
    ),
  },
  {
    title: 'OpenAI Integration',
    image: require('@site/static/img/mcp_working_with_llm.jpg').default,
    description: (
      <>
        Explore MCP integration with OpenAI's Agents SDK, announced in March 2025.
        Learn how to connect AI systems to external data sources using the open
        standard adopted by industry leaders.
      </>
    ),
  },
];

function Feature({image, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <img src={image} className={styles.featureSvg} alt={title} />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
