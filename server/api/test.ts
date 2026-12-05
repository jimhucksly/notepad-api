import { H3Event, H3Error } from 'h3';
import pkg from 'pg';
import db from '~~/utils/db';

export default defineEventHandler(async (event: H3Event) => {
  const nitroApp = useNitroApp() as any;
  const client = new pkg.Client(nitroApp.dbconfig);
  try {
    try {
      await client.connect();
    } catch (e) {
      throw new Error('database not connected: ' + (e as Error).message);
    }
    const $db = new db(client);
    const user = await $db.query().user({ id: 1 }).get();
    return user;
  } catch (e) {
    return new H3Error((e as Error).message);
  } finally {
    client.end();
  }
});
