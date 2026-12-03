import { H3Event, H3Error } from 'h3';
import pkg from 'pg';
import db from '~~/utils/db';

export default defineEventHandler(async (event: H3Event) => {
  try {
    const nitroApp = useNitroApp() as any;
    const client = new pkg.Client(nitroApp.dbconfig);
    try {
      await client.connect();
      const $db = new db(client);
      const user = $db.query().user({ id: 1 }).get();
      return user;
    } catch (e) {
      throw new Error('database not connected: ' + (e as Error).message);
    }
  } catch (e) {
    /* eslint-disable no-console */
    // console.error(e);
    return new H3Error((e as Error).message);
  } finally {
    //
  }
});
