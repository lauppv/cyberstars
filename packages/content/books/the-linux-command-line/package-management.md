# Package Management

If we spend any time in the Linux community, we hear many opinions as to which of the many Linux distributions is “best.” Often, these discussions get really silly, focusing on such things as the prettiness of the desktop background (some people won't use Ubuntu because of its default color scheme!) and other trivial matters.

The most important determinant of distribution quality is the *packaging system* and the vitality of the distribution's support community. As we spend more time with Linux, we see that its software landscape is extremely dynamic. Things are constantly changing. Most of the top-tier Linux distributions release new versions every six months and many individual program updates every day. To keep up with this blizzard of software, we need good tools for *package management*.

Package management is a method of installing and maintaining software on the system. Today, most people can satisfy all of their software needs by installing *packages* from their Linux distributor. This contrasts with the early days of Linux, when one had to download and compile *source code* to install software. There isn’t anything wrong with compiling source code; in fact, having access to source code is the great wonder of Linux. It gives us (and everybody else) the ability to examine and improve the system. It's just that having a precompiled package is faster and easier to deal with.

In this chapter, we will look at some of the command line tools used for package management. While all the major distributions provide powerful and sophisticated graphical programs for maintaining the system, it is important to learn about the command line programs, too. They can perform many tasks that are difficult (or impossible) to do with their graphical counterparts.

## Packaging Systems

Different distributions use different packaging systems, and as a general rule, a package intended for one distribution is not compatible with another distribution. Most distributions fall into one of two camps of packaging technologies: the Debian .deb camp and the Red Hat .rpm camp. There are some important exceptions such as Gentoo, Slackware, and Arch, but most others use one of these two basic systems, as shown in Table 14-1.

*Table 14-1: Major Packaging System Families*

| Packaging system | Distributions (partial listing) |
| --- | --- |
| Debian Style (.deb) | Debian, Ubuntu, Linux Mint, Raspberry Pi OS |
| Red Hat Style (.rpm) | Fedora, CentOS, Red Hat Enterprise Linux, OpenSUSE |

## How a Package System Works

The method of software distribution found in the proprietary software industry usually entails buying a piece of installation media such as an “install disk” or visiting a vendor's website and downloading a product and then running an “installation wizard” to install a new application on the system.

Linux doesn't work that way. Virtually all software for a Linux system will be found on the Internet. Most of it will be provided by the distribution vendor in the form of *package files*, and the rest will be available in source code form that can be installed manually. We'll talk about how to install software by compiling source code in Chapter 23.

### Package Files

The basic unit of software in a packaging system is the *package file*. A package file is a compressed collection of files that comprise the software package. A package may consist of numerous programs and data files that support the programs. In addition to the files to be installed, the package file also includes metadata about the package, such as a text description of the package and its contents. Additionally, many packages contain pre- and post-installation scripts that perform configuration tasks before and after the package installation.

Package files are created by a person known as a *package maintainer*, often (but not always) an employee of the distribution vendor. The package maintainer gets the software in source code form from the *upstream provider* (the author of the program), compiles it, and creates the package metadata and any necessary installation scripts. Often, the package maintainer will apply modifications to the original source code to improve the program's integration with the other parts of the Linux distribution.

### Repositories

While some software projects choose to perform their own packaging and distribution, most packages today are created by the distribution vendors and interested third parties. Packages are made available to the users of a distribution in central repositories that may contain many thousands of packages, each specially built and maintained for the distribution.

A distribution may maintain several different repositories for different stages of the software development life cycle. For example, there will usually be a “testing” repository that contains packages that have just been built and are intended for use by brave souls who are looking for bugs before the packages are released for general distribution. A distribution will often have a “development” repository where work-in-progress packages destined for inclusion in the distribution's next major release are kept.

A distribution may also have related third-party repositories. These are often needed to supply software that, for legal reasons such as patents or DRM anti-circumvention issues, cannot be included with the distribution. Perhaps the best known case is that of encrypted DVD support, which is not legal in the United States. The third-party repositories operate in countries where software patents and anti-circumvention laws do not apply. These repositories are usually wholly independent of the distribution they support, and to use them, one must know about them and manually include them in the configuration files for the package management system.

### Dependencies

Programs are seldom “standalone”; rather, they rely on the presence of other software components to get their work done. Common activities, such as input/output for example, are handled by routines shared by many programs. These routines are stored in what are called *shared libraries*, which provide essential services to more than one program. If a package requires a shared resource such as a shared library, it is said to have a *dependency*. Modern package management systems all provide some method of *dependency resolution* to ensure that when a package is installed, all of its dependencies are installed too.

### High- and Low-level Package Tools

Package management systems usually consist of two types of tools.

- Low-level tools which handle tasks such as installing and removing package files
- High-level tools that perform metadata searching and dependency resolution

In this chapter, we will look at the tools supplied with Debian-style systems (such as Ubuntu and many others) and those used by Red Hat products. While all Red Hat-style distributions rely on the same low-level program (`rpm`), they use different high-level tools. For our discussion, we will cover the high-level program `dnf`, used by Red Hat Enterprise Linux, CentOS, and Fedora. Other Red Hat-style distributions provide high-level tools with comparable features (see Table 14-2).

*Table 14- 2: Packaging System Tools*

| Distributions | Low-level tools | High-level tools |
| --- | --- | --- |
| Debian style | `dpkg` | `apt, apt-get, aptitude` |
| Fedora, Red Hat Enterprise Linux, CentOS | `rpm` | `dnf, yum` |

## Common Package Management Tasks

Many operations can be performed with the command line package management tools. We will look at the most common. Be aware that the low-level tools also support the creation of package files, an activity outside the scope of this book.

In the discussion below, the term `package_name` refers to the actual name of a package rather than the term `package_file`, which is the name of the file that contains the package. Also, before any package operations can be performed, the package repository needs to be queried so that the local copy of its database can be synchronized. Red Hat’s `dnf` program does this automatically and updates the local database if too much time has elapsed since the last update. On the other hand, Debian’s `apt` program must be run with the `update` command to explicitly update the local database. This needs to be done every so often. In the examples below, the `apt update` command is done before any operations, but in real life this only needs to be done every few hours to stay safe.

Since operations that involve installing or removing software on a system-wide basis is an administrative task, superuser privileges are required regardless of the package management tool.

### Finding a Package in a Repository

Using the high-level tools to search repository metadata, a package can be located based on its name or description (see Table 14-3).

*Table 14-3: Package Search Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `apt update; apt search search_string` |
| Red Hat | `dnf search search_string` |

For example, to search a `dnf` repository for the emacs text editor, we can use this command:

```text
dnf search emacs
```

### Installing a Package from a Repository

High-level tools permit a package to be downloaded from a repository and installed with full dependency resolution (see Table 14-4).

*Table 14-4: Package Installation Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `apt update; apt install package_name` |
| Red Hat | `dnf install package_name` |

For example, to install the emacs text editor from an `apt` repository on a Debian system, we can use this command:

```text
apt update; apt install emacs
```

### Installing a Package from a Package File

If a package file has been downloaded from a source other than a repository, it can be installed directly (though without dependency resolution) using a low-level tool (see Table 14-5).

*Table 14-5: Low-Level Package Installation Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `dpkg -i package_file` |
| Red Hat | `rpm -i package_file` |

For example, if the `emacs-22.1-7.fc7-i386.rpm` package file had been downloaded from a non-repository site, it would be installed this way:

```text
rpm -i emacs-22.1-7.fc7-i386.rpm
```

> [!NOTE]
> **Note:** Because this technique uses the low-level `rpm` program to perform the installation, no dependency resolution is performed. If `rpm` discovers a missing dependency, `rpm` will exit with an error.

### Removing a Package

Packages can be uninstalled using either the high-level or low-level tools. Table 14-6 shows the high-level tools.

*Table 14-6: Package Removal Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `apt remove package_name` |
| Red Hat | `dnf erase package_name` |

For example, to uninstall the emacs package from a Debian-style system, we can use this command:

```text
apt remove emacs
```

### Updating Packages from a Repository

The most common package management task is keeping the system up-to-date with the latest versions of packages. The high-level tools can perform this vital task in a single step (see Table 14-7).

*Table 14-7: Package Update Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `apt update; apt upgrade` |
| Red Hat | `dnf update` |

For example, to apply all available updates to the installed packages on a Debian-style system, we can use this command:

```text
apt update; apt upgrade
```

### Upgrading a Package from a Package File

If an updated version of a package has been downloaded from a non-repository source, it can be installed, replacing the previous version (see Table 14-8).

*Table 14-8: Low-Level Package Upgrade Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `dpkg -i package_file` |
| Red Hat | `rpm -U package_file` |

For example, to update an existing installation of emacs to the version contained in the package file `emacs-22.1-7.fc7-i386.rpm` on a Red Hat system, we can use this command:

```text
rpm -U emacs-22.1-7.fc7-i386.rpm
```

> [!NOTE]
> **Note:** `dpkg` does not have a specific option for upgrading a package versus installing one as `rpm` does.

### Listing Installed Packages

Table 14-9 lists the commands we can use to display a list of all the packages installed on the system.

*Table 14-9: Package Listing Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `dpkg -l` |
| Red Hat | `rpm -qa` |

### Determining Whether a Package is Installed

Table 14-10 list the low-level tools we can use to display whether a specified package is installed.

*Table 14-10: Package Status Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `dpkg -s package_name` |
| Red Hat | `rpm -q package_name` |

For example, to determine whether the emacs package is installed on a Debian style system, we can use this command:

```text
dpkg --status emacs
```

### Displaying Information About an Installed Package

If the name of an installed package is known, we can use the commands in Table 14-11 to display a description of the package.

*Table 14-11: Package Information Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `apt show package_name` |
| Red Hat | `dnf info package_name` |

For example, to see a description of the emacs package on a Debian-style system, we can use this command:

```text
apt-cache show emacs
```

### Finding Which Package Installed a File

To determine what package is responsible for the installation of a particular file, we can use the commands in Table 14-12.

*Table 14-12: Package File Identification Commands*

| Style | Command(s) |
| --- | --- |
| Debian | `dpkg -S file_name` |
| Red Hat | `rpm -qf file_name` |

For example, to see what package installed the `/usr/bin/vim` file on a Red Hat system, we can use the following:

```text
rpm -qf /usr/bin/vim
```

> [!NOTE] Distribution-Independent Package Formats
> Over the last several years distribution vendors have come out with universal package formats that are not tied to a particular Linux distribution. These include Snaps (developed and promoted by Canonical), Flatpaks (pioneered by Red Hat, but now widely available), and AppImages. Though they each work a little differently, their goal is to have an application and all of its dependencies bundled together and installed in a single piece. This is not an entirely new idea. In the early days of Linux (think the late 1990s) there was a technique called *static linking* which combined an application and its required libraries into a single large binary.
>
> There are some benefits to this packaging approach. First among them is reducing the effort needed to distribute an application. Rather than tailoring the application to work with the libraries and other support files included a distribution's base system, the application is built once and can be installed on any system. Some of these formats also run the application in a containerized sandbox to provide additional security.
>
> But there are some serious downsides too. Applications packaged this way are large. Sometimes *really* large. This has two effects. First, they require a lot of disk space to store. Second, their large size can make them very slow to load. This may not be much of an issue on modern ultra-fast hardware, but on older machines it’s a real problem. The next technical problem has to do with distribution integration. Since these applications bring all of their stuff with them, they don’t take advantage of the underlying distribution's facilities. Sometimes the containerized application cannot access system resources needed for optimal performance.
>
> Then there are the philosophical issues. Perhaps the biggest beneficiary of these all-in-one application packages are proprietary software vendors. They can build a Linux version once and every distribution can use it. No need to custom tailor their application for different distros.
>
> Users were not crying out for these packaging formats, and they do little to enhance the open-source community. Thus, until the various performance issues are resolved, using these formats is not recommended.

## Summing Up

In the chapters that follow, we will explore many different programs covering a wide range of application areas. While most of these programs are commonly installed by default, we may need to install additional packages if the necessary programs are not provided. With our newfound knowledge (and appreciation) of package management, we should have no problem installing and managing the programs we need.

> [!NOTE] The Linux Software Installation Myth
> People migrating from other platforms sometimes fall victim to the myth that software is somehow difficult to install under Linux and that the variety of packaging schemes used by different distributions is a hindrance. Well, it is a hindrance, but only to proprietary software vendors that want to distribute binary-only versions of their secret software.
>
> The Linux software ecosystem is based on the idea of open source code. If a program developer releases source code for a program, it is likely that a person associated with a distribution will package the program and include it in their repository. This method ensures that the program is well integrated into the distribution, and the user is given the convenience of “one-stop shopping” for software, rather than having to search for each program's website. Recently, major proprietary platform vendors have begun building application stores that mimic this idea.
>
> Device drivers are handled in much the same way, except that instead of being separate items in a distribution's repository, they become part of the Linux kernel. Generally speaking, there is no such thing as a “driver disk” in Linux. Either the kernel supports a device or it doesn't, and the Linux kernel supports a lot of devices. Many more, in fact, than Windows does. Of course, this is of no consolation if the particular device you need is not supported. When that happens, you need to look at the cause. A lack of driver support is usually caused by one of three things:
>
> **1\. The device is too new.** Since many hardware vendors don't actively support Linux development, it falls upon a member of the Linux community to write the kernel driver code. This takes time.
>
> **2\. The device is too exotic.** Not all distributions include every possible device driver. Each distribution builds its own kernels, and since kernels are very configurable (which is what makes it possible to run Linux on everything from wristwatches to mainframes), they may have overlooked a particular device. By locating and downloading the source code for the driver, it is possible for you (yes, you) to compile and install the driver yourself. This process is not overly difficult, but it is rather involved. We'll talk about compiling software in a later chapter.
>
> **3\. The hardware vendor is hiding something.** It has neither released source code for a Linux driver, nor has it released the technical documentation for somebody to create one for them. This means the hardware vendor is trying to keep the programming interfaces to the device a secret. Since we don't want secret devices in our computers, it is best that you avoid such products.

## Further Reading

Spend some time getting to know the package management system for your distribution. Each distribution provides documentation for its package management tools. In addition, here are some more generic sources:

- The *Debian GNU/Linux FAQ* chapter on package management provides an overview of package management on Debian systems : <https://www.debian.org/doc/manuals/debian-faq/pkg-basics.en.html>
- The home page for the RPM project: <http://www.rpm.org>
- A good article comparing Snap, Flatpak, and AppImage formats: https:// [www.baeldung.com/linux/snaps-flatpak-appimage](http://www.baeldung.com/linux/snaps-flatpak-appimage)

- For a little background, the Wikipedia has an article on metadata: <http://en.wikipedia.org/wiki/Metadata>
