import { Box, Container } from "@chakra-ui/react";
import { ReactNode, useState } from "react";

import { useRouter } from "next/router";
import { endpaperRoutes } from "../endpapers";
import { ArtSound } from "../ArtSound";
import { AmbientPrint } from "../AmbientPrint";
import Drawer from "./Drawer";
import Footer from "./Footer";
import Header from "./Header";
import { ScrollProgress } from "./ScrollProgress";
import { CustomCursor } from "./CustomCursor";

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  const { pathname, query } = useRouter();
  const paper = endpaperRoutes[pathname === "/blog/[slug]" ? "/blog/" + query.slug : pathname];
  const [isOpen, setIsOpen] = useState(false);
  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);

  return (
    <ArtSound><Box minH="100vh" display="flex" flexDirection="column" position="relative" zIndex="1">
      <CustomCursor />
      <ScrollProgress />
      <Container maxW="container.xl" flex="1">
        <Header onOpen={onOpen} />
        <Drawer isOpen={isOpen} onClose={onClose} />
        <Box as="main" py="12">
          {children}
          {paper && <AmbientPrint key={paper} form={paper} />}
        </Box>
      </Container>
      <Footer />
    </Box></ArtSound>
  );
};

export default Layout;
