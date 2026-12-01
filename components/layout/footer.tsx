import { Seal } from "@/components/brand/seal";
import { DotPanel } from "@/components/layout/dot-panel";
import { Row } from "@/components/layout/row";
import { site } from "@/content/site";
import { CopyrightYear } from "./copyright-year";

export function Footer() {
  return (
    <footer>
      <Row divider={false} innerClassName="py-10">
        <DotPanel className="mb-8 h-16" />
        <div className="flex items-center gap-3">
          <Seal className="size-8" />
          <div>
            <p className="font-mono text-sm font-medium">{site.name}</p>
            <p className="font-mono text-xs text-subtle">
              © <CopyrightYear /> · {site.footer.signoff}
            </p>
          </div>
        </div>
      </Row>
    </footer>
  );
}
