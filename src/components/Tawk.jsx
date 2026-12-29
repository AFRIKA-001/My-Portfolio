import TawkMessengerReact from '@tawk.to/tawk-messenger-react';

const noop = () => {};

const TawkChatWidget = () => {
  return (
    <TawkMessengerReact
      propertyId="6adf3e6799ee253476c23d91"
      widgetId="1k5s0nl3n"
      onBeforeLoad={noop}
      onStatusChange={noop}
      onLoad={noop}
    />
  );
};

export default TawkChatWidget;