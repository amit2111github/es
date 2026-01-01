const createSubscriber = require('pg-listen');
const { getPostgresClient } = require('../../client/pg');
const channel = 'product_channel';
const subscriber = createSubscriber({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT || 5432),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

const productTrigger = () => {
  getPostgresClient()
    .query(
      `
    CREATE OR REPLACE FUNCTION product_trigger()
    RETURNS TRIGGER AS $$
    DECLARE
      payload TEXT;
      product_id INT;

    BEGIN
      product_id := COALESCE(NEW.id, OLD.id);
      payload := json_build_object(
        'action', TG_OP,
        'id', product_id
      )::text;

      PERFORM pg_notify('${channel}', payload);
      RETURN COALESCE(NEW, OLD);
    END;
    $$ LANGUAGE plpgsql;
  `
    )
    .then(() => {
      getPostgresClient()
        .query(
          `
        CREATE TRIGGER trg_product_before
        BEFORE INSERT OR UPDATE OR DELETE
        ON products
        FOR EACH ROW
        EXECUTE FUNCTION product_trigger()
      `
        )
        .catch((e) => {
          // console.log('err', e.code);
          if (e.code === '42710') console.log('trigger exists');
          else console.log(e, e.code);
        });
    })
    .catch(console.log);
};

const consumeProduct = async (fn) => {
  await subscriber.connect();
  await subscriber.listenTo(channel);

  // await subscriber.listenTo(channel).catch((e) => console.log(e, ' here'));
  subscriber.notifications.on(channel, fn);
};

module.exports = { productTrigger, consumeProduct };
