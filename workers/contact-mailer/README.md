# Contact mailer setup

The Pages Function in `functions/api/contact.ts` sends valid submissions to the private `veyca-contact-mailer` Worker through the `CONTACT_MAILER` service binding.

The binding must be configured on the **Cloudflare Pages project** under Settings → Bindings → Service binding, with:

- Variable name: `CONTACT_MAILER`
- Service: `veyca-contact-mailer`

The existing root `wrangler.jsonc` configures the separate `veyca-dev` Worker; it is not the Pages project's configuration file. Do not add the Pages service binding there.

## Required account setup

1. Enable Cloudflare Email Sending for the dedicated `contact.veyca.dev` sender subdomain and publish the DNS records Cloudflare provides. This setup must not replace the root `veyca.dev` MX records used for inbound mail.
2. Verify `hello@veyca.dev` as the fixed recipient address.
3. Deploy the mailer with `npx wrangler deploy --config workers/contact-mailer/wrangler.jsonc`.
4. Add the `CONTACT_MAILER` service binding to the Pages **production** environment, then deploy the Pages site.
5. Send one test submission and confirm that it arrives at `hello@veyca.dev`.

Do not bind a public pull-request preview to the production mailer: previews would be able to send real messages to the inbox.
