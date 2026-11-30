import type { Metadata } from "next";
import type { FC } from "react";
import { ArrowUpRight, ZapIcon } from "lucide-react";
import { Bold, Copy, Heading } from "@sean0x42/koi/prose";
import { Stack, Container, Inline, Grid, Box } from "@sean0x42/koi/layout";
import { PrimaryButton } from "@/components/button";

export const metadata: Metadata = {
  title: "Handmade websites, designed with passion.",
  description:
    "Forget AI slop. Delight your customers with an intuive, fast and secure website they'll actually love.",
};

const HomePage: FC = () => (
  <Container>
    <Stack gap={8}>
      <Grid columns={2} gap={8} alignItems="center">
        <Stack gap={6} alignItems="start">
          <Stack gap={4}>
            <Heading size={1}>
              Handmade websites,
              <br />
              designed with passion.
            </Heading>

            <Copy size="large">
              Forget AI slop. Delight your customers with an intuitive, fast and
              secure website they&apos;ll actually love.
            </Copy>
          </Stack>

          <Stack gap={3} alignItems="start">
            <PrimaryButton icon={ArrowUpRight} href="/contact">
              Get a quote
            </PrimaryButton>

            <Inline gap={1}>
              <ZapIcon size={16} />
              <Copy>I typically respond within 24 hours</Copy>
            </Inline>
          </Stack>
        </Stack>

        <Box
          background="grey100"
          borderRadius="default"
          style={{ height: "400px" }}
        />
      </Grid>

      <Stack gap={4}>
        {/*<Heading size={2} align="center">
            A decade of happy clients
          </Heading>
*/}
        <Grid columns={2} gap={5} paddingHorizontal={0}>
          <Box
            background="grey100"
            padding={5}
            direction="column"
            gap={4}
            borderRadius="default"
          >
            <Copy>
              Quia et illum tempora consequatur aperiam sunt minus rerum.
              Corporis a voluptatem culpa sequi. Et qui ab velit est. Distinctio
              earum et dicta.
            </Copy>

            <Stack>
              <Copy>
                <Bold>Stephen Hamer</Bold>, Owner
              </Copy>
              <Copy>North Coast Marble &amp; Granite</Copy>
            </Stack>
          </Box>

          <Box
            background="grey100"
            padding={5}
            direction="column"
            gap={4}
            borderRadius="default"
          >
            <Copy>
              Quia et illum tempora consequatur aperiam sunt minus rerum.
              Corporis a voluptatem culpa sequi. Et qui ab velit est. Distinctio
              earum et dicta.
            </Copy>

            <Stack>
              <Copy>
                <Bold>Kerry Strydom</Bold>, CEO
              </Copy>
              <Copy>Australian Cancer Research Foundation</Copy>
            </Stack>
          </Box>
        </Grid>
      </Stack>

      <Heading size={2} align="center">
        How does it work?
      </Heading>
    </Stack>
  </Container>
);

export default HomePage;
