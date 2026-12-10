import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { NAV } from "./nav";

export function QuickSwitcher() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  function goTo(url: (typeof NAV)[number]["url"]) {
    setOpen(false);
    void navigate({ to: url });
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="h-8 w-8 justify-center px-2 text-muted-foreground sm:w-56 sm:justify-start"
        aria-label="Search tools"
        title="Search tools (Ctrl+K)"
        onClick={() => setOpen(true)}
      >
        <Search className="h-4 w-4" />
        <span className="hidden flex-1 text-left text-xs sm:inline">Search tools</span>
        <kbd className="hidden rounded border bg-muted px-1 text-[10px] sm:inline">Ctrl K</kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <DialogTitle className="sr-only">Search workspace tools</DialogTitle>
        <CommandInput placeholder="Search tools..." />
        <CommandList>
          <CommandEmpty>No matching tools.</CommandEmpty>
          <CommandGroup heading="Workspace">
            {NAV.map((item) => (
              <CommandItem key={item.url} value={`${item.title} ${item.desc}`} onSelect={() => goTo(item.url)}>
                <item.icon className="h-4 w-4 text-muted-foreground" />
                <span>{item.title}</span>
                <span className="ml-auto truncate text-xs text-muted-foreground">{item.desc}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}